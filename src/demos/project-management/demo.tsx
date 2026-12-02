import { useState } from 'react'
import { Link } from 'react-router'
import { ThemeScope, parseThemeSnapshot } from '@/design-system'
import snapshot from '../../../themes/platform-default.json'
import { ProjectManagementPage } from './page'
import { initialProjects, createMockProject } from './mock'

const theme = parseThemeSnapshot(snapshot)

export default function ProjectManagementDemo() {
  const [projects, setProjects] = useState(initialProjects)
  return (
    <ThemeScope config={theme.config} className="min-h-svh p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b pb-4 text-sm text-muted-foreground">
          <Link
            to="/components/button-group"
            className="text-primary underline-offset-4 hover:underline"
          >
            返回组件工作台
          </Link>
          <span>交互演示 · 数据仅保留在当前页面</span>
        </div>
        <ProjectManagementPage
          projects={projects}
          onCreate={async (input) => {
            const project = await createMockProject(input, projects)
            setProjects((previous) => [project, ...previous])
          }}
        />
      </div>
    </ThemeScope>
  )
}
