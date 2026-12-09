import type { PreviewProps } from '../../examples/types'
import { useState } from 'react'
import { IconCheck, IconStar } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { ButtonGroup } from '@/design-system/components/button-group/button-group'
import {
  ToggleGroup,
  ToggleGroupItem,
} from '@/design-system/components/toggle-group/toggle-group'
import { resolvedValue } from '@/design-system/foundations/config'
import { Feedback } from '@/design-system/examples/feedback'

export function ButtonGroupPreview({ config }: PreviewProps) {
  const [message, setMessage] = useState('选择一个时间范围或尝试下方操作。')
  const separated = Number(resolvedValue(config, 'group-gap')) > 0
  return (
    <>
      <section className="preview-section">
        <h3 className="preview-label mb-4">分段操作</h3>
        <ToggleGroup
          aria-label="时间范围"
          variant="outline"
          spacing={0}
          defaultValue={['本周']}
          onValueChange={(values) =>
            setMessage(
              values.length ? `已切换至${values[0]}。` : '已清除时间范围。',
            )
          }
        >
          {['今天', '本周', '本月'].map((item) => (
            <ToggleGroupItem key={item} value={item}>
              {item}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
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
