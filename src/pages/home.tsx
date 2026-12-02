import {
  IconPackages,
  IconCheck,
  IconCode,
  IconComponents,
  IconLayersIntersect,
  IconPalette,
  IconTerminal2,
} from '@tabler/icons-react'
import { Link } from 'react-router'
import { Button } from '@/design-system/components/button/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/design-system/components/card/card'

const foundations = [
  {
    icon: IconLayersIntersect,
    title: '清晰的工程结构',
    description: '页面、布局与基础组件各司其职，让每一次开发都有迹可循。',
    detail: 'TypeScript 严格模式 · 路径别名',
  },
  {
    icon: IconComponents,
    title: '可组合的基础组件',
    description: '从按钮到对话框，基于 shadcn/ui 自由组合，源码由你掌握。',
    detail: '按需引入 · 无障碍交互',
  },
  {
    icon: IconPalette,
    title: '一致的视觉语言',
    description: '统一颜色、圆角与间距，浅色和深色模式自然衔接。',
    detail: '语义化变量 · 响应式布局',
  },
]

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-2 font-mono text-xs tracking-wider text-muted-foreground">
          YOUR NEXT PROJECT STARTS HERE
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          让想法，从这里开始。
        </h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          一套轻量、清晰、可扩展的前端基础工程。
        </p>
      </div>
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden rounded-2xl border bg-accent/50 p-6 sm:p-9"
      >
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-card/70 px-3 py-1 text-xs font-medium text-primary">
            <IconCheck className="size-3.5" aria-hidden="true" />
            开发基础已就绪
          </span>
          <h2
            id="hero-title"
            className="mt-5 text-2xl leading-snug font-semibold tracking-tight sm:text-3xl"
          >
            专注产品，
            <br />
            从一个好的起点出发。
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
            路由、主题与常用组件已经准备好。打开组件示例，体验交互，然后开始构建你的第一个页面。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button render={<Link to="/components" />} nativeButton={false}>
              <IconComponents aria-hidden="true" />
              探索组件
            </Button>
            <Button
              variant="outline"
              render={
                <a
                  href="https://react.dev/learn"
                  target="_blank"
                  rel="noreferrer"
                />
              }
              nativeButton={false}
            >
              React 开发文档<span className="sr-only">（新窗口）</span>
            </Button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-12 hidden -translate-y-1/2 xl:block"
        >
          <div className="flex size-48 items-center justify-center rounded-[2.5rem] border border-primary/15 bg-card/70 shadow-sm">
            <IconPackages className="size-24 stroke-1 text-primary/70" />
          </div>
          <div className="absolute -top-5 -right-5 rounded-2xl border bg-card p-4">
            <IconCode className="size-7 text-primary" />
          </div>
          <div className="absolute -bottom-4 -left-7 rounded-xl border bg-card px-4 py-3 font-mono text-xs text-muted-foreground">
            build something good.
          </div>
        </div>
      </section>
      <section aria-labelledby="foundation-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="foundation-title" className="text-lg font-semibold">
            开发，从容有序
          </h2>
          <span className="text-xs text-muted-foreground">
            为持续迭代而设计
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {foundations.map(({ icon: Icon, title, description, detail }) => (
            <Card key={title} className="gap-4 shadow-none">
              <CardHeader>
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <CardTitle className="text-base">{title}</CardTitle>
                <CardDescription className="mt-1 leading-6">
                  {description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {detail}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <div className="grid gap-5 xl:grid-cols-[1.25fr_1fr]">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <IconTerminal2
                className="size-4 text-primary"
                aria-hidden="true"
              />
              日常开发
            </CardTitle>
            <CardDescription>在项目目录中运行这些命令。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ['pnpm dev', '启动开发服务'],
              ['pnpm build', '类型检查与生产构建'],
              ['pnpm lint', '检查代码规范'],
            ].map(([command, label]) => (
              <div
                key={command}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/70 px-4 py-3"
              >
                <code className="font-mono text-sm">{command}</code>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">你的下一步</CardTitle>
            <CardDescription>
              从小处开始，让基础工程逐步成为产品。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-5">
              {[
                ['体验组件交互', '按钮、输入框、对话框和表单反馈。'],
                ['创建第一个页面', '在 pages 中新增页面，并注册路由。'],
                ['调整产品主题', '在工作台调整参数，导出主题快照供页面复用。'],
              ].map(([title, detail]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <IconCheck className="size-3" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
