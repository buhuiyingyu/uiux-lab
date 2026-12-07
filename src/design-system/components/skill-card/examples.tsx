import { useRef, useState } from 'react'
import {
  IconPencil,
  IconFileText,
  IconCheckbox,
  IconShieldCheck,
  IconChartBar,
  IconLink,
} from '@tabler/icons-react'
import { SkillCardList, type SkillCardItem } from './skill-card'
import { Button } from '../button/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../dialog/dialog'
import type { PreviewProps } from '../../examples/types'
import {
  ListStateControls,
  type ListPreviewState,
} from '../../examples/list-state-controls'

const items: SkillCardItem[] = [
  {
    id: 'blog',
    title: 'GEO＋SEO Blog 创作',
    description:
      '围绕用户搜索与 AI 提问，找到有差异化的内容角度，生成融入品牌信息的文章。',
    category: '内容创作',
    icon: <IconPencil />,
    tone: 'violet',
  },
  {
    id: 'reference',
    title: '参考文章创作',
    description:
      '从参考文章中提炼结构与选题方向，结合品牌信息，写出有差异化的新文章。',
    category: '内容创作',
    icon: <IconFileText />,
    tone: 'teal',
  },
  {
    id: 'technical',
    title: '网站 GEO＋SEO 技术诊断',
    description:
      '找出影响搜索抓取和 AI 访问的网站技术问题，明确优先修什么、怎么修。',
    category: '诊断与审计',
    icon: <IconCheckbox />,
    tone: 'orange',
  },
  {
    id: 'brand',
    title: 'AI 品牌认知诊断与事实核查',
    description: '看清 AI 如何介绍品牌，发现与品牌事实不一致或缺少依据的说法。',
    category: '诊断与审计',
    icon: <IconShieldCheck />,
    tone: 'pink',
  },
  {
    id: 'performance',
    title: 'GEO 表现复盘与变化诊断',
    description:
      '看清品牌 AI 可见度与引用的变化，发现值得关注的问题，确定下一步行动。',
    category: '报告与监测',
    icon: <IconChartBar />,
    tone: 'blue',
  },
  {
    id: 'sources',
    title: '站外引用来源洞察',
    description:
      '从被 AI 引用的站外内容中，发现用户关心的问题和可跟进的内容机会。',
    category: '研究与洞察',
    icon: <IconLink />,
  },
]

export function SkillCardPreview({
  staticPreview = false,
}: Pick<PreviewProps, 'staticPreview'> = {}) {
  const [state, setState] = useState<ListPreviewState>('default')
  const [selected, setSelected] = useState<SkillCardItem | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  return (
    <div className="space-y-8">
      {!staticPreview && (
        <ListStateControls
          value={state}
          onValueChange={setState}
          description="点击卡片查看详情；列表加载显示加载提示，加载更多时保留已有卡片。"
        />
      )}
      <SkillCardList
        items={state === 'empty' || state === 'loading' ? [] : items}
        loading={state === 'loading' || state === 'loading-more'}
        hasMore={state !== 'end'}
        emptyAction={
          <Button
            className="mt-3"
            variant="outline"
            onClick={() => setState('default')}
          >
            查看示例卡片
          </Button>
        }
        onSelect={(item) => {
          trigger.current = document.activeElement as HTMLElement
          setSelected(item)
        }}
      />
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent finalFocus={trigger}>
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>{selected?.description}</DialogDescription>
          </DialogHeader>
          <p className="text-xs text-muted-foreground">{selected?.category}</p>
        </DialogContent>
      </Dialog>
    </div>
  )
}
