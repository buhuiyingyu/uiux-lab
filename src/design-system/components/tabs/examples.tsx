import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs'
export function TabsExample() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="项目内容">
        <TabsTrigger value="overview">概览</TabsTrigger>
        <TabsTrigger value="details">详情</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">项目概览</TabsContent>
      <TabsContent value="details">项目详情</TabsContent>
    </Tabs>
  )
}
