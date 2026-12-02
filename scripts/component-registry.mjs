import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { libraryVersion } from '../src/design-system/version.ts'

export const root = fileURLToPath(new URL('../', import.meta.url))
const slash = (value) => value.split(path.sep).join('/')
export function localFile(relative) {
  const resolved = path.resolve(root, relative)
  const fromRoot = path.relative(root, resolved)
  assert.ok(
    fromRoot && !fromRoot.startsWith('..') && !path.isAbsolute(fromRoot),
    `Outside repository: ${relative}`,
  )
  return resolved
}

function resolveSource(importer, specifier) {
  const name = specifier.split('?')[0]
  if (!name.startsWith('.') && !name.startsWith('@/')) return null
  const base = name.startsWith('@/')
    ? `src/${name.slice(2)}`
    : path.join(path.dirname(importer), name)
  for (const candidate of [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.json`,
    `${base}/index.ts`,
  ]) {
    const resolved = localFile(candidate)
    if (existsSync(resolved) && path.extname(resolved))
      return slash(path.relative(root, resolved))
  }
  throw new Error(`Missing import ${specifier} in ${importer}`)
}

export function sourceImports(file) {
  const source = readFileSync(localFile(file), 'utf8')
  if (file.endsWith('.json')) return []
  if (file.endsWith('.css'))
    return [...source.matchAll(/@import\s+['"]([^'"]+)['"]/g)].map(
      (match) => match[1],
    )
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true)
  return ast.statements
    .filter(
      (node) =>
        (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier,
    )
    .map((node) => node.moduleSpecifier.text)
}

export function sourceClosure(entries) {
  const found = new Set()
  function visit(file) {
    if (found.has(file)) return
    assert.ok(existsSync(localFile(file)), `Missing source: ${file}`)
    found.add(file)
    for (const specifier of sourceImports(file)) {
      const dependency = resolveSource(file, specifier)
      if (dependency) visit(dependency)
    }
  }
  entries.forEach(visit)
  return [...found].sort()
}

export function buildRegistry() {
  const directory = 'src/design-system/components'
  const components = readdirSync(localFile(directory), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: id }) => {
      const base = `${directory}/${id}`
      const meta = JSON.parse(
        readFileSync(localFile(`${base}/meta.json`), 'utf8'),
      )
      assert.equal(meta.id, id, 'Component folder and ID must agree')
      assert.ok(
        meta.name && meta.description && meta.exports.length,
        `Incomplete metadata: ${id}`,
      )
      const asset = (file) => (file ? `${base}/${file}` : null)
      const component = {
        ...meta,
        entry: asset(meta.entry),
        docs: asset(meta.docs),
        examples: asset(meta.examples),
        tokens: asset(meta.tokens),
        styles: meta.styles.map(asset),
      }
      for (const file of [
        component.entry,
        component.docs,
        component.examples,
        component.tokens,
        ...component.styles,
      ].filter(Boolean)) {
        assert.ok(
          file.startsWith(`${base}/`) &&
            !path.relative(localFile(base), localFile(file)).startsWith('..'),
          `Invalid component path: ${file}`,
        )
        assert.ok(existsSync(localFile(file)), `Missing asset: ${file}`)
      }
      const dependencies = [
        ...new Set(
          sourceImports(component.entry)
            .map((specifier) => resolveSource(component.entry, specifier))
            .filter(Boolean)
            .map(
              (file) =>
                file.match(/^src\/design-system\/components\/([^/]+)\//)?.[1],
            )
            .filter((dependency) => dependency && dependency !== id),
        ),
      ].sort()
      assert.deepEqual(
        [...meta.dependencies].sort(),
        dependencies,
        `Stale dependencies: ${id}`,
      )
      const files = sourceClosure([component.entry])
      assert.ok(
        files.every(
          (file) =>
            file.startsWith('src/design-system/') ||
            file.startsWith('references/'),
        ),
        `Runtime depends on application code: ${id}`,
      )
      return { ...component, files }
    })
    .sort((a, b) => a.id.localeCompare(b.id))
  for (const component of components)
    for (const dependency of component.dependencies)
      assert.ok(
        components.some((item) => item.id === dependency),
        `Unknown dependency ${dependency}`,
      )
  const pkg = JSON.parse(readFileSync(localFile('package.json'), 'utf8'))
  return {
    schemaVersion: 1,
    libraryVersion,
    framework: 'react',
    styles: 'src/design-system/styles.css',
    themeScope: 'src/design-system/foundations/theme-scope.tsx',
    defaultTheme: 'themes/platform-default.json',
    dependencies: pkg.dependencies,
    buildDependencies: {
      '@tailwindcss/vite': pkg.dependencies['@tailwindcss/vite'],
      vite: pkg.devDependencies.vite,
      typescript: pkg.devDependencies.typescript,
    },
    components,
  }
}
