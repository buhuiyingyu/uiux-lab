import { Link } from 'react-router'
import { Button } from '@/design-system/components/button/button'
export default function NotFound() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-primary">404 / NOT FOUND</p>
      <h1 className="mt-4 text-3xl font-semibold">这个页面还不存在</h1>
      <p className="mt-3 mb-7 text-muted-foreground">
        请检查地址，或回到首页继续探索。
      </p>
      <Button render={<Link to="/" />} nativeButton={false}>
        返回首页
      </Button>
    </div>
  )
}
