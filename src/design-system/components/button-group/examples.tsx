import type { PreviewProps } from '../../examples/types'
import { useState } from 'react'
import { IconCheck, IconStar } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { ButtonGroup } from '@/design-system/components/button-group/button-group'
import { resolvedValue } from '@/design-system/foundations/config'
import { Feedback } from '@/design-system/examples/feedback'

export function ButtonGroupPreview({ config }: PreviewProps) {
  const [period, setPeriod] = useState('本周')
  const [message, setMessage] = useState('选择一个时间范围或尝试下方操作。')
  const separated = Number(resolvedValue(config, 'group-gap')) > 0
  return (
    <>
      <section className="preview-section">
        <h3 className="preview-label mb-4">分段操作</h3>
        <ButtonGroup aria-label="时间范围" data-separated={separated}>
          {['今天', '本周', '本月'].map((item) => (
            <Button
              key={item}
              variant={item === period ? 'default' : 'outline'}
              aria-pressed={item === period}
              onClick={() => {
                setPeriod(item)
                setMessage(`已切换至${item}。`)
              }}
            >
              {item}
            </Button>
          ))}
        </ButtonGroup>
      </section>
      <section className="preview-section">
        <h3 className="preview-label mb-4">相关操作</h3>
        <ButtonGroup aria-label="内容操作" data-separated={separated}>
          <Button
            variant="outline"
            onClick={() => setMessage('已保存本地演示草稿。')}
          >
            <IconCheck />
            保存
          </Button>
          <Button
            variant="outline"
            onClick={() => setMessage('已收藏演示内容。')}
          >
            <IconStar />
            收藏
          </Button>
          <Button variant="outline" disabled>
            发布
          </Button>
        </ButtonGroup>
      </section>
      <Feedback>{message}</Feedback>
    </>
  )
}
