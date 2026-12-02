import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from './card'
export function CardExample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>项目资料</CardTitle>
        <CardDescription>在这里管理项目信息。</CardDescription>
      </CardHeader>
      <CardContent>内容区域</CardContent>
    </Card>
  )
}
