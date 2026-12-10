import { useId, useRef, useState } from 'react'
import {
  IconDownload,
  IconEdit,
  IconFileText,
  IconTrash,
} from '@tabler/icons-react'
import { FileList, type FileListItem } from './file-list'
import { fileTypeLabels, formatFileDate } from './file-list-model'
import { Button } from '../button/button'
import { Input } from '../input/input'
import { Label } from '../label/label'
import { Textarea } from '../textarea/textarea'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '../drawer/drawer'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '../dialog/dialog'
import { Feedback } from '../../examples/feedback'
import type { PreviewProps } from '../../examples/types'

type ExampleFile = FileListItem & { content: string; format: string }
const initialFiles: ExampleFile[] = [
  [
    'sunscreen-for-sensitive-skin-guide-blog-final',
    '主关键词：sunscreen for sensitive skin',
    'document',
  ],
  [
    'mineral-vs-chemical-sunscreen-comparison',
    '主关键词：mineral vs chemical sunscreen',
    'document',
  ],
  [
    'sensitive-skin-sunscreen-trends-2026',
    '主关键词：sensitive skin sunscreen trends',
    'document',
  ],
  [
    'what-is-mineral-sunscreen',
    '主关键词：what is mineral sunscreen',
    'document',
  ],
  [
    'faq-section-sunscreen-for-sensitive-skin-guide',
    '敏感肌防晒常见问题与解答',
    'document',
  ],
  ['UGREEN-UK-GEO-AUDIT-REPORT', '英国市场品牌可见度与内容机会分析', 'report'],
  ['GEO-Monitor-v2', '', 'report'],
  ['AI流量月报-2026-08', 'AI 来源访问、互动与询盘变化', 'report'],
  [
    'citability-rewrite-sunscreen-for-sensitive-skin-guide',
    '主关键词：sunscreen for sensitive skin',
    'document',
  ],
  ['SEO诊断报告内容框架模板', '', 'report'],
  [
    'blog-audit-sunscreen-for-sensitive-skin-guide',
    '主关键词：mineral sunscreen sensitive skin',
    'document',
  ],
  [
    'content-brief-sunscreen-for-sensitive-skin-guide',
    '文章结构、目标受众与参考资料',
    'document',
  ],
  ['关键词分组与内容计划', '按搜索意图整理主题与目标关键词', 'spreadsheet'],
  ['品牌素材参考.png', '产品素材与视觉参考', 'image'],
  ['品牌内容语气指南', '品牌表达、用词与写作示例', 'document'],
  ['竞品内容覆盖分析', '内容覆盖范围与主题机会', 'report'],
  ['内容发布排期', '八月文章发布与负责人安排', 'spreadsheet'],
  ['AI搜索引用表现周报', '各来源引用表现及变化记录', 'report'],
  ['产品常见问题整理', '产品功能、使用方式与服务说明', 'document'],
  ['网站内容资产清单', '页面类型、负责人及更新记录', 'spreadsheet'],
  ['海外市场调研摘要', '目标市场与本地化内容建议', 'document'],
  ['文章质量评审记录', '可读性、准确性与结构改进建议', 'report'],
  ['内容优化待办', '待优化页面、优先级与处理进度', 'spreadsheet'],
  ['季度内容策略', '目标、主题规划与效果衡量', 'document'],
].map(([name, description, type], index) => ({
  id: `file-${index + 1}`,
  name,
  description,
  type: type as FileListItem['type'],
  source:
    index === 13 || index === 14
      ? '手动上传'
      : index % 3 === 0
        ? '批量创作'
        : 'AI策略专家',
  creator: index % 4 === 2 ? '宋晓庆' : 'cindy li',
  updatedAt: new Date(
    Date.UTC(2026, 7, 19, 2, 42) - index * 36e5,
  ).toISOString(),
  format:
    type === 'spreadsheet' ? 'CSV' : type === 'image' ? 'PNG' : 'Markdown',
  downloadUnavailableReason:
    type === 'image' ? '示例未提供原始图片' : undefined,
  content:
    type === 'image'
      ? ''
      : type === 'spreadsheet'
        ? '主题,负责人,状态\n敏感肌防晒指南,cindy li,已完成\n矿物防晒对比,宋晓庆,进行中\n常见问题整理,cindy li,待开始'
        : `# ${name}\n\n${description || '内容分析与工作记录。'}\n\n## 内容概览\n\n围绕用户关注的问题整理信息，提供清晰的主题结构与内容建议。\n\n## 核心要点\n\n1. 明确目标受众与主要问题。\n2. 整理可验证的资料和参考信息。\n3. 完成内容评审并记录后续更新。\n\n这是用于组件交互演示的示例文件。`,
}))

const states = [
  { value: 'default', label: '默认' },
  { value: 'empty', label: '空状态' },
  { value: 'loading', label: '列表加载' },
  { value: 'error', label: '加载失败' },
] as const

export function FileListPreview({
  staticPreview = false,
}: Pick<PreviewProps, 'staticPreview'> = {}) {
  const [files, setFiles] = useState(initialFiles)
  const [state, setState] =
    useState<(typeof states)[number]['value']>('default')
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [editing, setEditing] = useState<{
    id: string
    kind: 'name' | 'description' | 'delete'
  } | null>(null)
  const [draft, setDraft] = useState('')
  const [message, setMessage] = useState('')
  const returnFocus = useRef<HTMLElement | null>(null)
  const container = useRef<HTMLDivElement>(null)
  const fieldId = useId()
  const preview = files.find((file) => file.id === previewId)
  const editFile = files.find((file) => file.id === editing?.id)
  const editLabel =
    editing?.kind === 'name'
      ? '重命名'
      : editing?.kind === 'description'
        ? '编辑描述'
        : '删除文件'
  function rememberFocus() {
    returnFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
  }
  function restoreFocus() {
    return returnFocus.current?.isConnected
      ? returnFocus.current
      : (container.current?.querySelector<HTMLButtonElement>(
          '[data-slot="file-list-actions"] button',
        ) ?? container.current)
  }
  function openPreview(item: FileListItem) {
    rememberFocus()
    setPreviewId(item.id)
  }
  function openEdit(
    item: ExampleFile,
    kind: 'name' | 'description' | 'delete',
  ) {
    rememberFocus()
    setDraft(kind === 'name' ? item.name : (item.description ?? ''))
    setEditing({ id: item.id, kind })
  }
  function download(item: FileListItem) {
    const file = files.find((record) => record.id === item.id)
    if (!file || file.downloadUnavailableReason) return
    const csv = file.type === 'spreadsheet'
    const blob = new Blob([csv ? '\ufeff' : '', file.content], {
      type: csv ? 'text/csv;charset=utf-8' : 'text/markdown;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${file.name.replace(/[\\/:*?"<>|]/g, '_')}.${csv ? 'csv' : 'md'}`
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage(`已开始下载「${file.name}」。`)
  }

  return (
    <div className="space-y-5" ref={container} tabIndex={-1}>
      {!staticPreview && (
        <div
          className="flex flex-wrap items-center gap-2 border-b pb-4"
          role="group"
          aria-label="文件列表状态"
        >
          <span className="preview-label mr-2">列表状态</span>
          {states.map((option) => (
            <Button
              key={option.value}
              variant={state === option.value ? 'secondary' : 'ghost'}
              aria-pressed={state === option.value}
              onClick={() => setState(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      )}
      <FileList
        items={
          state === 'empty'
            ? []
            : files.map((file) => ({
                ...file,
                actions: [
                  {
                    id: 'rename',
                    label: '重命名',
                    icon: <IconEdit aria-hidden="true" />,
                    onSelect: () => openEdit(file, 'name'),
                  },
                  {
                    id: 'description',
                    label: '编辑描述',
                    icon: <IconFileText aria-hidden="true" />,
                    onSelect: () => openEdit(file, 'description'),
                  },
                  {
                    id: 'delete',
                    label: '删除',
                    icon: <IconTrash aria-hidden="true" />,
                    destructive: true,
                    onSelect: () => openEdit(file, 'delete'),
                  },
                ],
              }))
        }
        onPreview={openPreview}
        onDownload={download}
        loading={state === 'loading'}
        error={state === 'error' ? '暂时无法获取文件，请重试。' : undefined}
        onRetry={() => {
          setState('default')
          setMessage('文件列表已重新加载。')
        }}
      />
      {!staticPreview && message && <Feedback>{message}</Feedback>}
      <Sheet
        open={!!preview}
        onOpenChange={(open) => {
          if (!open) setPreviewId(null)
        }}
      >
        <SheetContent finalFocus={restoreFocus}>
          <SheetHeader>
            <SheetTitle>文件预览</SheetTitle>
            <SheetDescription>查看文件内容与详细信息。</SheetDescription>
          </SheetHeader>
          {preview && (
            <>
              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 pb-4">
                <h3 className="font-medium [overflow-wrap:anywhere]">
                  {preview.name}
                </h3>
                {preview.description && (
                  <p className="text-sm text-muted-foreground [overflow-wrap:anywhere]">
                    {preview.description}
                  </p>
                )}
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3 text-sm [overflow-wrap:anywhere]">
                  <dt className="text-muted-foreground">文件类型</dt>
                  <dd>
                    {fileTypeLabels[preview.type]} · {preview.format}
                  </dd>
                  <dt className="text-muted-foreground">来源</dt>
                  <dd>{preview.source}</dd>
                  <dt className="text-muted-foreground">创建者</dt>
                  <dd>{preview.creator}</dd>
                  <dt className="text-muted-foreground">更新时间</dt>
                  <dd>{formatFileDate(preview.updatedAt)}</dd>
                  {preview.content && (
                    <>
                      <dt className="text-muted-foreground">文件大小</dt>
                      <dd>
                        {(
                          new Blob([
                            preview.type === 'spreadsheet' ? '\ufeff' : '',
                            preview.content,
                          ]).size / 1024
                        ).toFixed(1)}{' '}
                        KB
                      </dd>
                    </>
                  )}
                </dl>
                <div className="rounded-lg border bg-muted/30 p-4">
                  <h4 className="mb-3 text-sm font-medium">文件内容</h4>
                  {preview.content ? (
                    <pre className="font-sans text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
                      {preview.content}
                    </pre>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      此示例仅包含图片信息，暂无原始图片可供预览。
                    </p>
                  )}
                </div>
              </div>
              <SheetFooter>
                <Button
                  onClick={() => download(preview)}
                  disabled={!!preview.downloadUnavailableReason}
                >
                  <IconDownload aria-hidden="true" />
                  下载文件
                </Button>
                {preview.downloadUnavailableReason && (
                  <p className="text-xs text-muted-foreground">
                    {preview.downloadUnavailableReason}
                  </p>
                )}
                <SheetClose render={<Button variant="outline" />}>
                  关闭
                </SheetClose>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
      <Dialog
        open={!!editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null)
        }}
      >
        <DialogContent finalFocus={restoreFocus}>
          <DialogHeader>
            <DialogTitle>{editLabel}</DialogTitle>
            <DialogDescription className="[overflow-wrap:anywhere]">
              {editing?.kind === 'delete'
                ? `确认删除「${editFile?.name}」？删除后将从当前列表移除。`
                : `修改「${editFile?.name}」的${editing?.kind === 'name' ? '文件名称' : '文件描述'}。`}
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (!editing || !editFile) return
              if (editing.kind === 'name' && !draft.trim()) return
              if (editing.kind === 'delete') {
                setFiles((previous) =>
                  previous.filter((file) => file.id !== editing.id),
                )
                setMessage(`已删除「${editFile.name}」。`)
              } else {
                setFiles((previous) =>
                  previous.map((file) =>
                    file.id === editing.id
                      ? {
                          ...file,
                          [editing.kind]: draft.trim(),
                          updatedAt: new Date().toISOString(),
                        }
                      : file,
                  ),
                )
                setMessage(
                  `已保存「${editing.kind === 'name' ? draft.trim() : editFile.name}」。`,
                )
              }
              setEditing(null)
            }}
          >
            {editing?.kind !== 'delete' && (
              <div className="space-y-2">
                <Label htmlFor={fieldId}>
                  {editing?.kind === 'name' ? '文件名称' : '文件描述'}
                </Label>
                {editing?.kind === 'name' ? (
                  <Input
                    id={fieldId}
                    required
                    maxLength={200}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                ) : (
                  <Textarea
                    id={fieldId}
                    maxLength={500}
                    rows={4}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                )}
                {editing?.kind === 'name' && !draft.trim() && (
                  <p className="text-sm text-destructive">文件名称不能为空。</p>
                )}
              </div>
            )}
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>
                取消
              </DialogClose>
              <Button
                type="submit"
                variant={editing?.kind === 'delete' ? 'destructive' : 'default'}
                disabled={editing?.kind === 'name' && !draft.trim()}
              >
                {editing?.kind === 'delete' ? '确认删除' : '保存'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
