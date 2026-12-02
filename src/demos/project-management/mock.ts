import type { NewProject, Project } from './types'

export const initialProjects: Project[] = [
  {
    id: 'design',
    name: '设计规范整理',
    owner: '林一',
    status: '进行中',
    updatedAt: '2026-11-30',
  },
  {
    id: 'review',
    name: '组件交互评审',
    owner: '陈晨',
    status: '待开始',
    updatedAt: '2026-11-28',
  },
  {
    id: 'homepage',
    name: '首页视觉优化',
    owner: '周可',
    status: '已完成',
    updatedAt: '2026-11-26',
  },
]

export async function createMockProject(
  input: NewProject,
  projects: readonly Project[],
): Promise<Project> {
  await new Promise((resolve) => setTimeout(resolve, 350))
  if (projects.some((project) => project.name === input.name.trim()))
    throw new Error('已存在同名项目，请换一个名称。')
  return {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    owner: input.owner.trim(),
    status: '待开始',
    updatedAt: new Date().toLocaleDateString('sv-SE'),
  }
}
