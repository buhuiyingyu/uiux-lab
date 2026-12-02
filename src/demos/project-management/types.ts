export type Project = {
  id: string
  name: string
  owner: string
  status: '待开始' | '进行中' | '已完成'
  updatedAt: string
}

export type NewProject = Pick<Project, 'name' | 'owner'>
