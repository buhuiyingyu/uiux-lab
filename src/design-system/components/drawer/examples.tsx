import { useState } from 'react'
import { IconFolder } from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import { Input } from '@/design-system/components/input/input'
import { Label } from '@/design-system/components/label/label'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/design-system/components/drawer/drawer'
import { Feedback } from '@/design-system/examples/feedback'
import type { PreviewProps } from '@/design-system/examples/types'

export function DrawerPreview({
  staticPreview = false,
}: Pick<PreviewProps, 'staticPreview'> = {}) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('设计系统工作台')
  const [message, setMessage] = useState(
    '抽屉从页面右侧展开，按 Esc 或点击遮罩即可关闭。',
  )
  return (
    <div className="preview-launcher">
      <div className="preview-launch-icon">
        <IconFolder aria-hidden="true" />
      </div>
      <h3 className="preview-heading">项目详情</h3>
      <p className="preview-copy preview-muted">
        保留上下文，在侧边查看并编辑项目资料。
      </p>
      <Sheet
        open={staticPreview || open}
        modal={!staticPreview}
        onOpenChange={setOpen}
      >
        <SheetTrigger render={<Button />}>打开抽屉</SheetTrigger>
        <SheetContent
          initialFocus={staticPreview ? false : undefined}
          finalFocus={staticPreview ? false : undefined}
          style={
            staticPreview
              ? {
                  position: 'relative',
                  inset: 'auto',
                  translate: 'none',
                  transform: 'none',
                  height: 560,
                  maxWidth: '100%',
                  margin: '24px 0 0 auto',
                  transition: 'none',
                }
              : undefined
          }
        >
          <SheetHeader>
            <SheetTitle>项目详情</SheetTitle>
            <SheetDescription>
              修改名称后保存，结果仅用于本地预览。
            </SheetDescription>
          </SheetHeader>
          <form
            className="flex min-h-0 flex-1 flex-col overflow-y-auto"
            onSubmit={(event) => {
              event.preventDefault()
              const next = String(
                new FormData(event.currentTarget).get('name'),
              ).trim()
              if (!next) {
                ;(
                  event.currentTarget.elements.namedItem(
                    'name',
                  ) as HTMLInputElement
                ).setCustomValidity('名称不能只包含空格。')
                event.currentTarget.reportValidity()
                return
              }
              setName(next)
              setMessage(`已保存「${next}」的演示资料。`)
              setOpen(false)
            }}
          >
            <div className="preview-stack p-4">
              <Label htmlFor="drawer-name">项目名称</Label>
              <Input
                id="drawer-name"
                name="name"
                required
                maxLength={60}
                defaultValue={name}
                onInput={(event) => event.currentTarget.setCustomValidity('')}
              />
              <Label htmlFor="drawer-owner" className="mt-4">
                所属空间
              </Label>
              <Input id="drawer-owner" value="设计团队" readOnly />
              <p className="preview-label preview-muted mt-4">
                当前视觉方案会同步应用到抽屉内的所有组件。
              </p>
            </div>
            <SheetFooter>
              <Button type="submit">保存详情</Button>
              <SheetClose render={<Button type="button" variant="outline" />}>
                取消
              </SheetClose>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <Feedback>{message}</Feedback>
    </div>
  )
}
