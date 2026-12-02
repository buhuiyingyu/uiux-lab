import { useState, type FormEvent } from 'react'
import { IconCheck, IconLoader2, IconPlus } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ComponentsDemo() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')
  const [buttonFeedback, setButtonFeedback] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = name.trim()
    if (!value) {
      setError('请输入项目名称，不能只包含空格。')
      return
    }
    setFeedback(`已完成「${value}」的创建演示。此示例不会保存数据。`)
    setOpen(false)
    setName('')
    setError('')
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-2 font-mono text-xs tracking-wider text-muted-foreground">
          COMPONENT PLAYGROUND
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          小组件，大可能。
        </h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          在真实交互中探索基础组件，作为下一个页面的起点。
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>按钮</CardTitle>
            <CardDescription>用清晰的层级，表达操作的轻重。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setButtonFeedback('已触发主要操作。')}>
                主要操作
              </Button>
              <Button
                variant="secondary"
                onClick={() => setButtonFeedback('已触发次要操作。')}
              >
                次要操作
              </Button>
              <Button
                variant="outline"
                onClick={() => setButtonFeedback('已触发轮廓按钮。')}
              >
                轮廓按钮
              </Button>
              <Button
                variant="ghost"
                onClick={() => setButtonFeedback('已触发轻量操作。')}
              >
                轻量操作
              </Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button disabled>禁用状态</Button>
              <Button disabled variant="outline">
                <IconLoader2 className="animate-spin" aria-hidden="true" />
                加载状态
              </Button>
            </div>
            <p role="status" className="min-h-6 text-sm text-muted-foreground">
              {buttonFeedback || '点击任意可用按钮，查看操作反馈。'}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>输入框</CardTitle>
            <CardDescription>
              可见的标签和明确的说明，让输入更轻松。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="demo-name">项目名称</Label>
              <Input
                id="demo-name"
                placeholder="例如：我的工作空间"
                autoComplete="off"
                aria-describedby="demo-name-help"
              />
              <p id="demo-name-help" className="text-xs text-muted-foreground">
                此处可自由输入，内容仅保留在当前页面。
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="demo-disabled">工作空间 ID</Label>
              <Input id="demo-disabled" value="workspace-demo" disabled />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>对话框与表单</CardTitle>
            <CardDescription>
              体验打开、校验、提交与关闭的完整流程。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border border-dashed bg-muted/40 px-5 py-9 text-center">
              <div className="mx-auto mb-4 flex size-11 items-center justify-center rounded-xl bg-card text-primary shadow-sm">
                <IconPlus aria-hidden="true" />
              </div>
              <h2 className="text-sm font-medium">给你的新想法起个名字</h2>
              <p className="mt-2 mb-5 text-sm text-muted-foreground">
                这是一段本地交互演示，不会创建真实项目。
              </p>
              <Dialog
                open={open}
                onOpenChange={(nextOpen) => {
                  setOpen(nextOpen)
                  if (nextOpen) {
                    setError('')
                    setFeedback('')
                  }
                }}
              >
                <DialogTrigger render={<Button />}>
                  <IconPlus aria-hidden="true" />
                  创建项目示例
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>创建项目示例</DialogTitle>
                    <DialogDescription>
                      填写项目名称，体验表单反馈。数据不会发送到服务器。
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="project-name">
                        项目名称 <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="project-name"
                        name="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value)
                          setError('')
                        }}
                        maxLength={40}
                        required
                        autoComplete="off"
                        placeholder="例如：灵感工作台"
                        aria-invalid={!!error}
                        aria-describedby={
                          error ? 'project-name-error' : 'project-name-help'
                        }
                      />
                      <p
                        id="project-name-help"
                        className="text-xs text-muted-foreground"
                      >
                        最多 40 个字符。
                      </p>
                      {error && (
                        <p
                          id="project-name-error"
                          role="alert"
                          className="text-sm text-destructive"
                        >
                          {error}
                        </p>
                      )}
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setOpen(false)}
                      >
                        取消
                      </Button>
                      <Button type="submit">完成演示</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <div role="status" className="mt-4 min-h-6 text-sm text-primary">
              {feedback && (
                <span className="flex items-start gap-2">
                  <IconCheck
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {feedback}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>主题与设计变量</CardTitle>
            <CardDescription>
              切换右上角主题，查看组件在不同模式下的表现。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-3 gap-3">
              {[
                ['bg-primary', 'Primary'],
                ['bg-secondary', 'Secondary'],
                ['bg-accent', 'Accent'],
              ].map(([color, label]) => (
                <div key={label}>
                  <div className={`mb-2 h-20 rounded-lg border ${color}`} />
                  <p className="font-mono text-xs text-muted-foreground">
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-muted p-4 text-sm leading-7 text-muted-foreground">
              颜色通过语义化变量统一管理。修改一处，即可让按钮、卡片与表单保持一致。
            </div>
            <p className="text-xs leading-6 text-muted-foreground">
              支持键盘 Tab 导航、对话框 Escape 关闭，以及系统减少动态效果设置。
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
