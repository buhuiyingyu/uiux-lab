import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import {
  IconDeviceDesktop,
  IconMinus,
  IconAdjustmentsHorizontal,
  IconSettings,
  IconDeviceMobile,
} from '@tabler/icons-react'
import { Button } from '@/design-system/components/button/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/design-system/components/drawer/drawer'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/design-system/components/tabs/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/design-system/components/table/table'
import { ComponentPreview } from '@/studio/preview/component-preview'
import { ParameterPanel } from '@/studio/parameter-panel/parameter-panel'
import { ComponentDownloads } from '@/studio/scheme-actions/component-downloads'
import { useDesignSystem } from '@/studio/context'
import { componentDefinitions, findComponent } from '@/studio/catalog'
import { resolvedValue } from '@/design-system/foundations/config'
import NotFound from './not-found'
import { cn } from '@/lib/utils'

export default function DesignStudio() {
  const { componentId } = useParams()
  const component = findComponent(componentId)
  const { config } = useDesignSystem()
  const [viewport, setViewport] = useState('fluid')
  const [panelCollapsed, setPanelCollapsed] = useState(false)
  const collapseButton = useRef<HTMLButtonElement>(null)
  const expandButton = useRef<HTMLButtonElement>(null)
  const previousPanelCollapsed = useRef(panelCollapsed)
  const scrollArea = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (previousPanelCollapsed.current !== panelCollapsed) {
      const button = panelCollapsed
        ? expandButton.current
        : collapseButton.current
      button?.focus({ preventScroll: true })
      previousPanelCollapsed.current = panelCollapsed
    }
  }, [panelCollapsed])
  useEffect(() => {
    scrollArea.current?.scrollTo(0, 0)
  }, [componentId])
  if (!component)
    return (
      <div className="overflow-auto p-8">
        <NotFound />
      </div>
    )
  const relevant = componentDefinitions(component.id)
  return (
    <div
      className={cn(
        'relative h-full min-h-0 lg:grid',
        panelCollapsed
          ? 'lg:grid-cols-[minmax(0,1fr)]'
          : 'lg:grid-cols-[minmax(0,1fr)_324px]',
      )}
    >
      <Button
        ref={expandButton}
        variant="outline"
        size="icon-lg"
        className={cn(
          'studio-parameter-fab absolute right-6 bottom-6 z-30 hidden size-12 rounded-full bg-card',
          panelCollapsed && 'lg:inline-flex',
        )}
        aria-label="展开视觉参数面板"
        title="展开视觉参数面板"
        aria-expanded={false}
        aria-controls="desktop-parameter-panel"
        onClick={() => setPanelCollapsed(false)}
      >
        <IconSettings className="size-5" aria-hidden="true" />
      </Button>
      <div className="flex h-full min-h-0 min-w-0 flex-col">
        <div
          className={cn(
            'min-h-0 flex-1 overflow-y-auto p-4 sm:p-6',
            component.id === 'sidebar' && 'flex flex-col',
          )}
          data-workspace-scroll=""
          ref={scrollArea}
        >
          <div className="mb-6 flex shrink-0 items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                {component.label}
              </h1>
            </div>
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    className="lg:hidden"
                    variant="outline"
                    size="icon"
                    aria-label="打开视觉参数"
                  />
                }
              >
                <IconAdjustmentsHorizontal />
              </SheetTrigger>
              <SheetContent className="gap-0 p-0">
                <SheetHeader className="border-b">
                  <SheetTitle>视觉参数</SheetTitle>
                  <SheetDescription>
                    修改后立即应用到当前视觉方案。
                  </SheetDescription>
                </SheetHeader>
                <div className="min-h-0 flex-1">
                  <ParameterPanel componentId={component.id} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <Tabs
            defaultValue="preview"
            className={cn(
              'gap-4',
              component.id === 'sidebar' && 'min-h-0 flex-1',
            )}
          >
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <TabsList aria-label="工作台内容">
                <TabsTrigger value="preview">实时预览</TabsTrigger>
                <TabsTrigger value="tokens">参数映射</TabsTrigger>
              </TabsList>
              <div className="flex flex-wrap items-center gap-2">
                <ComponentDownloads componentId={component.id} />
                <Tabs value={viewport} onValueChange={setViewport}>
                  <TabsList aria-label="预览画布宽度">
                    <TabsTrigger value="fluid" aria-label="自适应画布">
                      <IconDeviceDesktop className="size-4" />
                    </TabsTrigger>
                    <TabsTrigger value="mobile" aria-label="375px 画布">
                      <IconDeviceMobile className="size-4" />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>
            <TabsContent value="preview" className="m-0 min-h-0 min-w-0">
              <ComponentPreview
                compact={viewport === 'mobile'}
                componentId={component.id}
              />
            </TabsContent>
            <TabsContent
              value="tokens"
              className="m-0 min-w-0 overflow-hidden rounded-xl border bg-card"
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>参数</TableHead>
                    <TableHead>当前值</TableHead>
                    <TableHead>来源</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {relevant.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <p>{item.label}</p>
                        <code className="text-xs text-muted-foreground">
                          --{item.id}
                        </code>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {resolvedValue(config, item.id)}
                        {item.unit}
                        {config.values[item.id] === null && (
                          <span className="mt-1 block font-sans text-muted-foreground">
                            继承
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="max-w-56 whitespace-normal text-xs text-muted-foreground">
                        {item.source}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <div
        id="desktop-parameter-panel"
        className={cn(
          'm-3 hidden min-h-0 overflow-hidden rounded-xl border bg-card shadow-sm',
          !panelCollapsed && 'lg:block',
        )}
      >
        <ParameterPanel
          componentId={component.id}
          headerAction={
            <Button
              ref={collapseButton}
              variant="ghost"
              size="icon"
              aria-label="收起视觉参数面板"
              title="收起视觉参数面板"
              aria-expanded
              aria-controls="desktop-parameter-panel"
              onClick={() => setPanelCollapsed(true)}
            >
              <IconMinus aria-hidden="true" />
            </Button>
          }
        />
      </div>
    </div>
  )
}
