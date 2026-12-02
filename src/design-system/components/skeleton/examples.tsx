import { Skeleton } from './skeleton'
export function SkeletonExample() {
  return (
    <div aria-busy="true" aria-label="正在加载">
      <Skeleton className="h-5 w-40" />
    </div>
  )
}
