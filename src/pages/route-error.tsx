import { Button } from '@/design-system/components/button/button'
export function RouteError() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-semibold">页面暂时无法显示</h1>
      <p className="mt-3 mb-6 text-muted-foreground">
        可能是加载失败或页面发生异常，请刷新后重试。
      </p>
      <div className="flex gap-3">
        <Button onClick={() => window.location.reload()}>刷新重试</Button>
        <Button
          variant="outline"
          render={<a href={import.meta.env.BASE_URL} />}
          nativeButton={false}
        >
          返回首页
        </Button>
      </div>
    </main>
  )
}
