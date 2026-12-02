import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { buildRegistry, localFile } from './component-registry.mjs'
import { format } from 'prettier'

const registry = buildRegistry()
const file = localFile('registry/components.json')
if (process.argv.includes('--check')) {
  assert.deepEqual(
    JSON.parse(readFileSync(file, 'utf8')),
    registry,
    '组件索引已过期，请执行 pnpm registry:build。',
  )
  console.log(
    `Registry verified: ${registry.components.length} components, ${registry.libraryVersion}`,
  )
} else {
  mkdirSync(localFile('registry'), { recursive: true })
  writeFileSync(
    file,
    await format(JSON.stringify(registry), { parser: 'json' }),
  )
  console.log(
    `Registry generated: ${registry.components.length} components, ${registry.libraryVersion}`,
  )
}
