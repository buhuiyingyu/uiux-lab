import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import ts from 'typescript'

// 只读取 AST 中的字面量，不执行参考 HTML 中的脚本。
const html = readFileSync(process.argv[2], 'utf8')
const css = html.match(/<style id="visual-tokens">([\s\S]*?)<\/style>/)?.[1]
if (!css) throw new Error('未找到 visual-tokens')
const tokens = Object.fromEntries(
  [...css.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((match) => [
    match[1],
    match[2].trim(),
  ]),
)
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map((match) => match[1])
  .join('\n')
const ast = ts.createSourceFile(
  'reference.js',
  scripts,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.JS,
)
let specifications
function literal(node) {
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal)
  if (ts.isObjectLiteralExpression(node))
    return Object.fromEntries(
      node.properties.map((property) => {
        if (!ts.isPropertyAssignment(property))
          throw new Error('不支持的对象成员')
        return [property.name.text, literal(property.initializer)]
      }),
    )
  // 该引用函数只表示遮罩值；读取已经提取的 CSS，不调用函数。
  if (
    ts.isCallExpression(node) &&
    node.expression.getText(ast) === 'rgbaLabel' &&
    node.arguments.length === 0
  )
    return tokens['overlay-scrim']
  throw new Error(`拒绝非字面量: ${node.kind}`)
}
function visit(node) {
  if (
    ts.isVariableDeclaration(node) &&
    node.name.getText(ast) === 'detailedSpecifications'
  )
    specifications = literal(node.initializer)
  ts.forEachChild(node, visit)
}
visit(ast)
if (!specifications) throw new Error('未找到详细规范')
const reference = {
  title: 'Muse 详细视觉与组件规范 v2.0',
  source: 'uiux-visual-system.html',
  sha256: createHash('sha256').update(html).digest('hex'),
  note: '参考文档的原始候选值与规则；其中 Muse、Base UI、业务接口、固定浅色等约束不代表当前项目要求。',
  tokens,
  sections: Object.entries(specifications).map(([id, section]) => ({
    id,
    ...section,
  })),
}
mkdirSync('src/design-system', { recursive: true })
writeFileSync(
  'src/design-system/reference.json',
  JSON.stringify(reference, null, 2) + '\n',
)
console.log(
  `已整理 ${Object.keys(tokens).length} 个原始变量、${reference.sections.length} 个详细章节、${reference.sections.reduce((sum, section) => sum + section.rows.length, 0)} 条规则。`,
)
