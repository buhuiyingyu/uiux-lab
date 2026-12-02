import { useState } from 'react'
import { IconPlus } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { Input } from '@/design-system/components/input/input'
import { Label } from '@/design-system/components/label/label'
import { Feedback } from '@/design-system/examples/feedback'

export function ButtonInputPreview() {
  const [message, setMessage] = useState('填写表单，体验输入与提交。')
  return (
    <>
      <section className="preview-section">
        <h3 className="preview-label mb-4">按钮变体</h3>
        <div className="preview-gap flex flex-wrap">
          {(
            ['default', 'secondary', 'outline', 'ghost', 'destructive'] as const
          ).map((variant, index) => (
            <Button
              key={variant}
              variant={variant}
              onClick={() =>
                setMessage(
                  `已触发${['主要', '次级', '描边', '透明', '危险'][index]}操作。`,
                )
              }
            >
              {
                ['主要操作', '次级操作', '描边按钮', '透明按钮', '危险操作'][
                  index
                ]
              }
            </Button>
          ))}
          <Button disabled>禁用状态</Button>
        </div>
      </section>
      <section className="preview-section preview-columns">
        <form
          className="preview-stack"
          onSubmit={(event) => {
            event.preventDefault()
            const value = String(
              new FormData(event.currentTarget).get('name'),
            ).trim()
            setMessage(
              value
                ? `已提交「${value}」，仅保留在本次演示中。`
                : '名称不能只包含空格。',
            )
          }}
        >
          <Label htmlFor="demo-name">项目名称</Label>
          <Input
            id="demo-name"
            name="name"
            required
            maxLength={60}
            placeholder="为你的灵感命名"
          />
          <p className="preview-label preview-muted">
            清晰的名称，让内容更易查找。
          </p>
          <Button type="submit" className="mt-2 self-start">
            <IconPlus />
            创建项目
          </Button>
        </form>
        <div className="preview-stack">
          <Label htmlFor="demo-error">错误状态</Label>
          <Input
            id="demo-error"
            aria-invalid="true"
            aria-describedby="demo-error-help"
            placeholder="请输入名称"
          />
          <p id="demo-error-help" className="preview-label preview-error">
            此项仅展示错误样式。
          </p>
          <Label htmlFor="demo-disabled">禁用状态</Label>
          <Input id="demo-disabled" disabled value="不可编辑的字段" />
        </div>
      </section>
      <Feedback>{message}</Feedback>
    </>
  )
}
