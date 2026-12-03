import { useState } from 'react'
import {
  IconBookmark,
  IconUser,
  IconDownload,
  IconTrash,
} from '@tabler/icons-react'
import { CardList, CardListSelectionBar } from './card-list'
import { Button } from '../button/button'

const items = [
  {
    id: 'camera',
    title: '商品替换',
    description: '替换场景中的商品，保留原构图与光影关系。',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'headphones',
    title: '商品套图',
    description: '根据商品图生成统一风格的电商主图套图。',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'interior',
    title: '场景创作',
    description: '探索空间与光影，为创意找到新的表达。',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'crop',
    title: '智能裁剪 · 为不同平台生成合适的画面',
    description:
      '根据目标画幅智能调整构图，保留主体细节，一次生成适合多个平台的图片。',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'product',
    title: '产品精修 · 突出材质与细节',
    description:
      '优化商品的光影、色彩与质感，让每一张产品图片保持清晰自然的视觉效果。',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'space',
    title: '空间灵感 · 记录日常生活的美好角落',
    description: '整理空间中的材质、家具与色彩搭配，为下一次场景创作收集灵感。',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
  },
].map((item, index) => ({
  ...item,
  detail: (
    <span className="flex items-center gap-2">
      @Muse 官方 <span>·</span>
      <IconUser className="size-3" aria-hidden="true" />
      {[25, 12, 8, 16, 6, 20][index]}
      <span>·</span>
      <IconBookmark className="size-3" aria-hidden="true" />0
    </span>
  ),
}))

const variants = [
  {
    value: 'borderless',
    label: '上图下文 · 无边框',
    description: '轻量展示，突出图片与内容。',
  },
  {
    value: 'bordered',
    label: '上图下文 · 有边框',
    description: '完整边框，明确卡片的内容边界。',
  },
  {
    value: 'image',
    label: '只有图',
    description: '纯图片展示，适用于素材与作品集。',
  },
] as const

const states = [
  { value: 'default', label: '默认' },
  { value: 'empty', label: '空状态' },
  { value: 'loading', label: '列表加载' },
  { value: 'loading-more', label: '加载更多' },
  { value: 'end', label: '没有更多数据' },
] as const

export function CardListPreview() {
  const [state, setState] = useState<string>('default')
  const [favorites, setFavorites] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [removed, setRemoved] = useState<string[]>([])
  const previewItems = items
    .filter((item) => !removed.includes(item.id))
    .map((item) => ({
      ...item,
      actions: [
        {
          id: 'favorite',
          label: favorites.includes(item.id) ? '取消收藏' : '收藏',
          onSelect: () => {
            const saved = favorites.includes(item.id)
            setFavorites((previous) =>
              saved
                ? previous.filter((id) => id !== item.id)
                : [...previous, item.id],
            )
            setMessage(`已${saved ? '取消收藏' : '收藏'}「${item.title}」`)
          },
        },
        {
          id: 'copy-name',
          label: '复制名称',
          onSelect: () => {
            void navigator.clipboard.writeText(item.title).then(
              () => setMessage(`已复制「${item.title}」的名称`),
              () => setMessage('复制失败，请检查浏览器剪贴板权限。'),
            )
          },
        },
      ],
    }))
  return (
    <div className="space-y-8">
      <div className="space-y-3 border-b pb-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="列表状态"
        >
          <span className="mr-2 text-sm font-medium">列表状态</span>
          {states.map(({ value, label }) => (
            <Button
              key={value}
              variant={state === value ? 'secondary' : 'ghost'}
              aria-pressed={state === value}
              onClick={() => {
                setState(value)
                if (value === 'empty' || value === 'loading') setSelected([])
              }}
            >
              {label}
            </Button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          三种样式展示同一批卡片，共用多选结果；点击可选中或取消选中，图片右下角可打开更多操作。
        </p>
        <p role="status" className="text-xs text-muted-foreground">
          {message}
        </p>
      </div>
      {variants.map(({ value, label, description }, index) => (
        <section key={value} aria-label={label} className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
              0{index + 1}
            </span>
            <div>
              <h2 className="text-sm font-semibold">{label}</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {description}
              </p>
            </div>
          </div>
          <CardList
            variant={value}
            items={state === 'empty' || state === 'loading' ? [] : previewItems}
            loading={state === 'loading' || state === 'loading-more'}
            hasMore={state !== 'end'}
            selectedIds={selected}
            onSelectionChange={setSelected}
            emptyMessage="暂无卡片"
            emptyDescription="还没有可展示的内容，添加卡片后即可查看。"
            emptyAction={
              <Button
                className="mt-3"
                variant="outline"
                onClick={() => {
                  setState('default')
                  setRemoved([])
                }}
              >
                查看示例卡片
              </Button>
            }
          />
        </section>
      ))}
      <CardListSelectionBar
        selectedCount={selected.length}
        onClear={() => setSelected([])}
        onSelectAll={() => setSelected(previewItems.map((item) => item.id))}
        allSelected={selected.length === previewItems.length}
        actions={
          <>
            <Button
              variant="outline"
              onClick={() =>
                setMessage(
                  `下载演示：已选择 ${selected.length} 项，业务接入后执行批量下载。`,
                )
              }
            >
              <IconDownload aria-hidden="true" />
              下载
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setRemoved((previous) => [...previous, ...selected])
                setMessage(`已删除 ${selected.length} 项示例卡片。`)
                setSelected([])
              }}
            >
              <IconTrash aria-hidden="true" />
              删除
            </Button>
          </>
        }
      />
    </div>
  )
}
