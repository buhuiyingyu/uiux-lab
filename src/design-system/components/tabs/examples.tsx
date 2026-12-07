import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs'
import { IconUser, IconBox, IconPhoto, IconFile } from '@tabler/icons-react'

const categories = [
  {
    value: 'characters',
    label: '角色',
    icon: IconUser,
    count: 12,
    copy: '管理角色设定、形象与人物档案。',
  },
  {
    value: 'props',
    label: '产品与道具',
    icon: IconBox,
    count: 8,
    copy: '整理产品素材与创作中使用的道具。',
  },
  {
    value: 'scenes',
    label: '场景',
    icon: IconPhoto,
    count: 6,
    copy: '浏览空间、环境与场景参考。',
  },
] as const

function BrowserTabsExample() {
  const pages = [
    {
      id: 'library',
      title: 'Entity 库',
      copy: '集中管理角色、产品与道具、场景。',
    },
    {
      id: 'archive',
      title: '创作档案',
      copy: '查看已保存的创作记录与历史版本。',
    },
    { id: 'design', title: '设计规范', copy: '查看团队共享的组件与视觉规范。' },
  ]
  return (
    <Tabs defaultValue="library">
      <TabsList variant="browser" aria-label="浏览器页签">
        {pages.map((page) => (
          <TabsTrigger key={page.id} value={page.id}>
            <IconFile aria-hidden="true" />
            <span className="truncate">{page.title}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {pages.map((page) => (
        <TabsContent
          key={page.id}
          value={page.id}
          className="min-h-24 rounded-b-lg border border-t-0 p-4"
        >
          <p className="preview-label">{page.title}</p>
          <p className="preview-muted mt-1 text-xs">{page.copy}</p>
        </TabsContent>
      ))}
    </Tabs>
  )
}

export function TabsPreview() {
  return (
    <div className="space-y-12">
      <section className="space-y-3">
        <div>
          <h2 className="text-[length:var(--text-ui)] leading-(--leading-description) font-bold">
            下划线页签
          </h2>
          <p className="preview-muted text-xs">
            用于页面主导航，底部指示线标记当前位置。
          </p>
        </div>
        <Tabs defaultValue="library">
          <TabsList variant="line" aria-label="资源导航">
            <TabsTrigger value="library">Entity 库</TabsTrigger>
            <TabsTrigger value="archive">创作档案</TabsTrigger>
          </TabsList>
          <TabsContent value="library" className="rounded-lg bg-muted/40 p-4">
            <p className="preview-label">Entity 库</p>
            <p className="preview-muted mt-1 text-xs">
              集中管理角色、产品与道具、场景，随时用于新的创作。
            </p>
          </TabsContent>
          <TabsContent value="archive" className="rounded-lg bg-muted/40 p-4">
            <p className="preview-label">创作档案</p>
            <p className="preview-muted mt-1 text-xs">
              回顾已保存的创作记录、版本与灵感。
            </p>
          </TabsContent>
        </Tabs>
      </section>

      {(
        [
          {
            variant: 'default',
            title: '分段页签',
            copy: '浅色容器搭配白色选中项，适合同级视图切换。',
          },
          {
            variant: 'pill',
            title: '胶囊页签',
            copy: '独立圆角标签，以品牌色强调当前分类。',
          },
        ] as const
      ).map(({ variant, title, copy }) => (
        <section key={variant} className="space-y-3">
          <div>
            <h2 className="text-[length:var(--text-ui)] leading-(--leading-description) font-bold">
              {title}
            </h2>
            <p className="preview-muted text-xs">{copy}</p>
          </div>
          <Tabs defaultValue="characters">
            <TabsList variant={variant} aria-label={title}>
              {categories.map(({ value, label }) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map(({ value, label, copy: description, count }) => (
              <TabsContent
                key={value}
                value={value}
                className="rounded-lg border p-4"
              >
                <p className="preview-label">
                  {label}
                  <span className="preview-muted ml-2 font-normal">
                    {count} 项
                  </span>
                </p>
                <p className="preview-muted mt-1 text-xs">{description}</p>
              </TabsContent>
            ))}
          </Tabs>
        </section>
      ))}

      <section className="space-y-3">
        <div>
          <h2 className="text-[length:var(--text-ui)] leading-(--leading-description) font-bold">
            浏览器页签
          </h2>
          <p className="preview-muted text-xs">
            适合多页面工作区，支持页签切换和横向滚动。
          </p>
        </div>
        <BrowserTabsExample />
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-[length:var(--text-ui)] leading-(--leading-description) font-bold">
            补充用法 · 图标、数量与禁用
          </h2>
          <p className="preview-muted text-xs">
            方向键移动，Enter / 空格选择，Home / End 跳转首尾；禁用项不可选择。
          </p>
        </div>
        <Tabs defaultValue="characters">
          <TabsList variant="line" aria-label="带数量的分类">
            {categories.map(({ value, label, icon: Icon, count }) => (
              <TabsTrigger key={value} value={value}>
                <Icon aria-hidden="true" />
                {label}
                <span className="rounded-full bg-muted px-1.5 text-xs">
                  {count}
                </span>
              </TabsTrigger>
            ))}
            <TabsTrigger value="archived" disabled>
              已归档
            </TabsTrigger>
          </TabsList>
          {categories.map(({ value, copy }) => (
            <TabsContent
              key={value}
              value={value}
              className="preview-muted py-2"
            >
              {copy}
            </TabsContent>
          ))}
          <TabsContent value="archived">归档内容暂不可用。</TabsContent>
        </Tabs>
      </section>
    </div>
  )
}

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
