import assert from 'node:assert/strict'
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  buildRegistry,
  localFile,
  sourceClosure,
} from './component-registry.mjs'

// A real consumer built only from the asset closure, with no studio or app files.
const registry = buildRegistry()
const ids = [
  'button-group',
  'toggle-group',
  'agent-input',
  'card-list',
  'file-list',
  'dialog',
  'drawer',
  'input',
  'table',
  'select',
  'dropdown-menu',
  'tooltip',
]
const entries = ids.map(
  (id) => registry.components.find((component) => component.id === id).entry,
)
const files = sourceClosure([
  registry.styles,
  registry.themeScope,
  'src/design-system/foundations/theme-snapshot.ts',
  ...entries,
])
const directory = localFile('.tmp/consumer')
for (const file of [...files, registry.defaultTheme]) {
  const target = path.resolve(directory, file)
  assert.ok(target.startsWith(directory + path.sep))
  mkdirSync(path.dirname(target), { recursive: true })
  copyFileSync(localFile(file), target)
}
writeFileSync(
  path.join(directory, 'index.html'),
  '<!doctype html><html lang="zh-CN"><head><meta name="viewport" content="width=device-width,initial-scale=1" /><title>UIUX consumer check</title><link rel="icon" href="data:," /></head><body><div id="root"></div><script type="module" src="./src/main.tsx"></script></body></html>',
)
writeFileSync(
  path.join(directory, 'src/main.tsx'),
  `
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { ThemeScope } from './design-system/foundations/theme-scope'
import { parseThemeSnapshot } from './design-system/foundations/theme-snapshot'
import { AgentInput } from './design-system/components/agent-input/agent-input'
import { CardList } from './design-system/components/card-list/card-list'
import { FileList } from './design-system/components/file-list/file-list'
import { Button } from './design-system/components/button/button'
import { ButtonGroup } from './design-system/components/button-group/button-group'
import { ToggleGroup, ToggleGroupItem } from './design-system/components/toggle-group/toggle-group'
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from './design-system/components/dialog/dialog'
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from './design-system/components/drawer/drawer'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './design-system/components/select/select'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from './design-system/components/dropdown-menu/dropdown-menu'
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './design-system/components/tooltip/tooltip'
import snapshot from '../themes/platform-default.json'
const theme = parseThemeSnapshot(snapshot).config
const custom = { ...theme, values: { ...theme.values, 'brand-600': '#216b50', 'dialog-radius': 28, card: '#f3f8f5' } }
function Scope({ name, config }: { name: string; config: typeof theme }) {
  const [value, setValue] = useState('')
  const [sent, setSent] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  return <ThemeScope config={config} className="space-y-4 p-6" data-consumer={name}>
    <h1>{name}</h1>
    <ToggleGroup aria-label="独立时间范围" variant="outline" spacing={0} defaultValue={['week']}>
      <ToggleGroupItem value="today">今天</ToggleGroupItem><ToggleGroupItem value="week">本周</ToggleGroupItem><ToggleGroupItem value="month">本月</ToggleGroupItem><ToggleGroupItem value="disabled" disabled>不可用</ToggleGroupItem>
    </ToggleGroup>
    <ButtonGroup aria-label="独立相关操作" data-separated="false"><Button variant="outline">保存</Button><Button variant="outline">收藏</Button><Button variant="outline" disabled>发布</Button></ButtonGroup>
    <AgentInput value={value} onValueChange={setValue} onSubmit={text => {setSent(text); setValue('')}} prompts={['快捷提示']} />
    <p role="status">{sent}</p>
    <div className="flex flex-wrap gap-2">
      <Dialog><DialogTrigger render={<Button />}>独立弹窗</DialogTrigger><DialogContent><DialogTitle>{name} 弹窗</DialogTitle><DialogDescription>主题继承检查</DialogDescription></DialogContent></Dialog>
      <Sheet><SheetTrigger render={<Button />}>独立抽屉</SheetTrigger><SheetContent><SheetTitle>{name} 抽屉</SheetTitle><SheetDescription>主题继承检查</SheetDescription></SheetContent></Sheet>
      <Select items={[{value:'a',label:'选项 A'},{value:'b',label:'选项 B'}]} defaultValue="a"><SelectTrigger aria-label="独立选择器"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">选项 A</SelectItem><SelectItem value="b">选项 B</SelectItem></SelectContent></Select>
      <DropdownMenu><DropdownMenuTrigger render={<Button />}>独立菜单</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>菜单操作</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
      <TooltipProvider><Tooltip><TooltipTrigger render={<Button />}>独立提示</TooltipTrigger><TooltipContent>说明</TooltipContent></Tooltip></TooltipProvider>
    </div>
    <CardList items={[{id:'one',title:'卡片一'},{id:'two',title:'卡片二'}]} selectedIds={selected} onSelectionChange={setSelected} />
    <FileList items={[{id:'file',name:'独立文件',type:'document',source:'手动上传',creator:'测试用户',updatedAt:'2026-08-19T10:42:00+08:00'}]} onPreview={file => setSent(file.name)} />
  </ThemeScope>
}
createRoot(document.getElementById('root')!).render(<><Scope name="默认方案" config={theme} /><Scope name="自定义方案" config={custom} /></>)
`,
)
writeFileSync(
  path.join(directory, 'tsconfig.json'),
  JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2023',
        lib: ['ES2023', 'DOM'],
        module: 'ESNext',
        moduleResolution: 'bundler',
        jsx: 'react-jsx',
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        allowImportingTsExtensions: true,
        resolveJsonModule: true,
        types: ['vite/client'],
      },
      include: ['src'],
    },
    null,
    2,
  ),
)
writeFileSync(
  path.join(directory, 'src/styles.css'),
  "@import './design-system/styles.css';\n@source './main.tsx';\n",
)
const result = await build({
  configFile: false,
  root: directory,
  plugins: [react(), tailwindcss()],
  logLevel: 'warn',
  build: { write: false },
})
const chunks = (Array.isArray(result) ? result : [result]).flatMap(
  (output) => output.output,
)
for (const chunk of chunks.filter((chunk) => chunk.type === 'chunk')) {
  for (const moduleId of Object.keys(chunk.modules)) {
    assert.ok(
      !moduleId.replaceAll('\\', '/').includes('/src/studio/'),
      moduleId,
    )
    const normalized = moduleId.replaceAll('\\', '/')
    assert.ok(
      !normalized.startsWith(localFile('src').replaceAll('\\', '/') + '/'),
      `Consumer escaped to original source: ${moduleId}`,
    )
  }
}
assert.ok(
  chunks.some(
    (chunk) => chunk.type === 'asset' && chunk.fileName.endsWith('.css'),
  ),
)
console.log(
  `Independent consumer built from ${files.length} asset files. Typecheck: pnpm exec tsc -p .tmp/consumer/tsconfig.json`,
)
