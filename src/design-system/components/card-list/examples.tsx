import { useState } from 'react'
import { IconFolder, IconLayoutGrid, IconStar } from '@tabler/icons-react'
import { CardList } from './card-list'
import { Feedback } from '../../examples/feedback'

const items = [
  {
    id: '产品设计',
    title: '产品设计',
    description: '从需求到界面，记录每一步设计决策。',
    detail: '12 个文档',
    icon: <IconLayoutGrid className="size-7" />,
  },
  {
    id: '灵感收藏',
    title: '灵感收藏',
    description: '将日常灵感整理为可复用的创意素材。',
    detail: '24 个素材',
    icon: <IconStar className="size-7" />,
  },
  {
    id: '团队协作',
    title: '团队协作',
    description: '汇聚团队资料，让每一次协作更清晰。',
    detail: '8 位成员',
    icon: <IconFolder className="size-7" />,
  },
]
export function CardListPreview() {
  const [selected, setSelected] = useState('')
  return (
    <>
      <CardList
        items={items}
        selectedId={selected}
        onSelect={setSelected}
        actionLabel="选择空间"
      />
      <Feedback>
        {selected
          ? '已选择「' + selected + '」。'
          : '选择任意卡片，查看按钮的选中反馈。'}
      </Feedback>
    </>
  )
}
