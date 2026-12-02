import { useState } from 'react'
import { IconBook, IconSearch } from '@tabler/icons-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/design-system/components/accordion/accordion'
import { Badge } from '@/design-system/components/badge/badge'
import { Input } from '@/design-system/components/input/input'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/design-system/components/tabs/tabs'
import { definitions, reference } from '@/design-system/foundations/config'

const adoption = [
  [
    '视觉参数',
    '颜色、字号、间距、圆角、控件尺寸、阴影和动效接入配置台。部分组件参数由原始变量映射，来源已逐项标注。',
  ],
  [
    '原生交互',
    '按钮、输入、滑块、选择器、页签、手风琴、菜单、弹窗沿用 shadcn/ui（Base UI / Nova）。保留默认键盘和焦点行为。',
  ],
  [
    '预览边界',
    '参考方案默认以浅色呈现，配置只影响画布及其弹窗。配置台主题独立，原文的业务专属规则不作为当前项目要求。',
  ],
  [
    '使用与导出',
    'JSON 保存可编辑参数及继承关系；CSS 同时导出变量和组件样式映射。交互逻辑不进入主题文件。',
  ],
]
export default function Specifications() {
  const [search, setSearch] = useState('')
  const [opened, setOpened] = useState<string[]>(['color'])
  const query = search.trim().toLowerCase()
  const sections = reference.sections
    .map((section) => ({
      ...section,
      rows: section.title.toLowerCase().includes(query)
        ? section.rows
        : section.rows.filter((row) =>
            row.join(' ').toLowerCase().includes(query),
          ),
    }))
    .filter((section) => section.rows.length)
  const tokens = Object.entries(reference.tokens).filter(([key, value]) =>
    `${key} ${value}`.toLowerCase().includes(query),
  )
  return (
    <div className="space-y-7">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs tracking-wider text-muted-foreground">
          <IconBook className="size-4" aria-hidden="true" />
          REFERENCE LIBRARY
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          规范，成为共同的语言。
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          从提供的 HTML 提取、分类与映射。保留原始出处，明确本项目的采用范围。
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          [Object.keys(reference.tokens).length, '原始视觉变量'],
          [reference.sections.length, '详细规范章节'],
          [
            reference.sections.reduce(
              (sum, section) => sum + section.rows.length,
              0,
            ),
            '参考规则',
          ],
        ].map(([count, label]) => (
          <div key={label} className="rounded-xl border bg-card px-5 py-4">
            <span className="font-mono text-2xl font-semibold">{count}</span>
            <span className="ml-3 text-sm text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
      <section className="rounded-xl border bg-card p-5">
        <h2 className="mb-4 font-semibold">当前项目采用方式</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {adoption.map(([title, description]) => (
            <div key={title}>
              <h3 className="text-sm font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <div className="rounded-lg border border-primary/15 bg-accent/40 px-4 py-3 text-sm leading-6 text-muted-foreground">
        以下保留参考文档原文。出现的「当前项目」「Base UI」「固定浅色」与 Muse
        业务限制描述的是原始材料，不是本项目的执行指令。当前可调整{' '}
        {definitions.length} 项参数；其他变量与规则保留为参考。
      </div>
      <Tabs defaultValue="rules" className="gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label="规范类型">
            <TabsTrigger value="rules">详细规范</TabsTrigger>
            <TabsTrigger value="tokens">原始变量</TabsTrigger>
          </TabsList>
          <div className="relative w-full sm:w-72">
            <IconSearch
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
            />
            <Input
              aria-label="查找规范"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="搜索规则、变量、推荐值…"
              className="pl-9"
            />
          </div>
        </div>
        <TabsContent value="rules">
          <Accordion
            multiple
            value={query ? sections.map((section) => section.id) : opened}
            onValueChange={setOpened}
            className="rounded-xl border bg-card px-5"
          >
            {sections.map((section) => (
              <AccordionItem key={section.id} value={section.id}>
                <AccordionTrigger className="text-left">
                  <span>{section.title}</span>
                  <Badge
                    variant="outline"
                    className="ml-auto shrink-0 font-normal"
                  >
                    {section.rows.length} 条
                  </Badge>
                </AccordionTrigger>
                <AccordionContent>
                  <div
                    className="overflow-x-auto"
                    tabIndex={0}
                    aria-label={`${section.title}参考表`}
                  >
                    <table className="w-full min-w-[600px] text-left text-sm">
                      <thead>
                        <tr className="bg-muted">
                          {section.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="p-3 font-medium"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.rows.map((row, index) => (
                          <tr
                            key={index}
                            className="border-b align-top last:border-0"
                          >
                            {row.map((cell, column) => (
                              <td
                                key={column}
                                className={`p-3 leading-6 ${column === 0 ? 'w-36 font-medium' : 'text-muted-foreground'}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          {!sections.length && (
            <p role="status" className="p-8 text-center text-muted-foreground">
              没有找到匹配的规范。
            </p>
          )}
        </TabsContent>
        <TabsContent value="tokens">
          <div
            className="overflow-x-auto rounded-xl border bg-card"
            tabIndex={0}
            aria-label="原始变量表"
          >
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-muted">
                  <th scope="col" className="p-4">
                    变量
                  </th>
                  <th scope="col" className="p-4">
                    原始值
                  </th>
                  <th scope="col" className="p-4">
                    配置台
                  </th>
                </tr>
              </thead>
              <tbody>
                {tokens.map(([key, value]) => (
                  <tr key={key} className="border-t">
                    <td className="p-4 font-mono text-xs">--{key}</td>
                    <td className="p-4 font-mono text-xs break-words">
                      {value}
                    </td>
                    <td className="p-4 text-xs whitespace-nowrap text-muted-foreground">
                      {definitions.some((item) => item.id === key)
                        ? '已接入'
                        : '参考值'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!tokens.length && (
            <p role="status" className="p-8 text-center text-muted-foreground">
              没有找到匹配的变量。
            </p>
          )}
        </TabsContent>
      </Tabs>
      <p className="text-xs leading-6 text-muted-foreground">
        来源：{reference.source} · {reference.title}
        。提取过程仅解析字面量，不执行 HTML 脚本；原始参考与当前配置分别维护。
      </p>
    </div>
  )
}
