import { useRef, useState } from 'react'
import {
  IconPencil,
  IconFileText,
  IconCheckbox,
  IconShieldCheck,
  IconChartBar,
  IconLink,
  IconExternalLink,
  IconMessage,
  IconWallet,
} from '@tabler/icons-react'
import {
  MetricCardList,
  SkillCardList,
  type MetricCardItem,
  type SkillCardItem,
} from './skill-card'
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

const metrics: MetricCardItem[] = [
  {
    id: 'ai-visits',
    title: 'AI来源访问',
    value: '4,835',
    description: 'GA4 · AI 引荐会话',
    info: '来自 AI 平台引荐的访问会话数，数据来源为 GA4。',
    icon: <IconExternalLink />,
  },
  {
    id: 'engagement',
    title: '互动率',
    value: '81.7%',
    description: '3,951 / 4,835 互动会话',
    info: '互动会话数占 AI 引荐会话数的比例，以 AI 引荐会话数为分母计算。',
    icon: <IconChartBar />,
  },
  {
    id: 'leads',
    title: '询盘次数',
    value: '—',
    description: '需在 GA4 中将 generate_lead 设为关键事件',
    info: 'AI 引荐流量产生的询盘次数。需在 GA4 中将 generate_lead 设为关键事件；未配置时显示「—」。',
    icon: <IconMessage />,
  },
  {
    id: 'lead-rate',
    title: '询盘转化率',
    value: '—',
    description: '需在 GA4 中将 generate_lead 设为关键事件',
    info: '发生询盘的 AI 引荐会话数占 AI 引荐会话数的比例。需先在 GA4 中配置 generate_lead 关键事件。',
    icon: <IconMessage />,
  },
  {
    id: 'purchase-rate',
    title: '购买转化率',
    value: '3.23%',
    description: '156 / 4,835 购买会话',
    info: '发生购买的 AI 引荐会话数占 AI 引荐会话数的比例。同一会话只计一次，与交易数分别统计。',
    icon: <IconChartBar />,
  },
  {
    id: 'revenue',
    title: '购买收入',
    value: '$8,624.50',
    description: 'GA4 · USD',
    info: 'AI 引荐流量带来的购买收入，数据来源为 GA4，单位为美元（USD）。',
    icon: <IconWallet />,
  },
]

export function SkillCardPreview({
  staticPreview = false,
}: Pick<PreviewProps, 'staticPreview'> = {}) {
  const [state, setState] = useState<ListPreviewState>('default')
  const [selected, setSelected] = useState<SkillCardItem | null>(null)
  const [selectedMetric, setSelectedMetric] = useState('leads')
  const trigger = useRef<HTMLElement | null>(null)
  return (
    <div className="space-y-8">
      {!staticPreview && (
        <ListStateControls
          value={state}
          onValueChange={setState}
          description="状态切换同时应用于技能卡片和数据指标卡片；列表加载显示加载提示，加载更多时保留已有卡片。"
        />
      )}
      <section className="space-y-4" aria-label="技能入口卡片示例">
        <div className="flex items-start gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
            01
          </span>
          <div>
            <h2 className="text-sm font-semibold">技能入口 · 图标与文字</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              展示技能名称、简介与分类，点击查看详情。
            </p>
          </div>
        </div>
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
      </section>
      <section className="space-y-4" aria-label="数据指标卡片示例">
        <div className="flex items-start gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
            02
          </span>
          <div>
            <h2 className="text-sm font-semibold">数据指标 · 数值与说明</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              汇总关键指标，支持选中切换与信息提示。以下为示例数据。
            </p>
          </div>
        </div>
        <MetricCardList
          items={state === 'empty' || state === 'loading' ? [] : metrics}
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
          selectedId={selectedMetric}
          onSelect={(item) => setSelectedMetric(item.id)}
        />
      </section>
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
