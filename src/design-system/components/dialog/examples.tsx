import { useState } from 'react'
import { IconFileText } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { Input } from '@/design-system/components/input/input'
import { Label } from '@/design-system/components/label/label'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/design-system/components/dialog/dialog'
import { Feedback } from '@/design-system/examples/feedback'
import type { PreviewProps } from '@/design-system/examples/types'

export function DialogPreview({
  staticPreview = false,
}: Pick<PreviewProps, 'staticPreview'> = {}) {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState(
    '打开弹窗查看尺寸、圆角、阴影与表单样式。',
  )
  const [error, setError] = useState('')
  return (
    <div className="preview-launcher">
      <div className="preview-launch-icon">
        <IconFileText aria-hidden="true" />
      </div>
      <h3 className="preview-heading">创建新的创意空间</h3>
      <p className="preview-copy preview-muted">
        让一个简短任务，在独立的弹窗中完成。
      </p>
      <Dialog
        open={staticPreview || open}
        modal={!staticPreview}
        onOpenChange={(next) => {
          setOpen(next)
          setError('')
        }}
      >
        <DialogTrigger render={<Button />}>打开弹窗</DialogTrigger>
        <DialogContent
          initialFocus={staticPreview ? false : undefined}
          finalFocus={staticPreview ? false : undefined}
          style={
            staticPreview
              ? {
                  position: 'relative',
                  inset: 'auto',
                  translate: 'none',
                  transform: 'none',
                  maxHeight: 'none',
                  maxWidth: '100%',
                  margin: '24px auto',
                  animation: 'none',
                }
              : undefined
          }
        >
          <DialogHeader>
            <DialogTitle>创建创意空间</DialogTitle>
            <DialogDescription>
              填写一个名称。此表单仅用于本地交互演示。
            </DialogDescription>
          </DialogHeader>
          <form
            className="preview-stack"
            onSubmit={(event) => {
              event.preventDefault()
              const name = String(
                new FormData(event.currentTarget).get('name'),
              ).trim()
              if (!name) {
                setError('名称不能只包含空格。')
                return
              }
              setMessage(`已完成「${name}」的创建演示。`)
              setOpen(false)
            }}
          >
            <Label htmlFor="dialog-name">空间名称</Label>
            <Input
              id="dialog-name"
              name="name"
              required
              maxLength={40}
              placeholder="例如：夏日灵感"
              aria-invalid={!!error}
              aria-describedby={error ? 'dialog-error' : undefined}
              onChange={() => setError('')}
            />
            {error && (
              <p
                id="dialog-error"
                role="alert"
                className="preview-error preview-label"
              >
                {error}
              </p>
            )}
            <DialogFooter className="mt-4">
              <DialogClose render={<Button type="button" variant="outline" />}>
                取消
              </DialogClose>
              <Button type="submit">完成演示</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Feedback>{message}</Feedback>
    </div>
  )
}
