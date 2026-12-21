export type ProjectStatus = 'planning' | 'in-progress' | 'completed'

export interface Project {
  id: number
  name: string
  description: string
  status: ProjectStatus
  updatedAt: string
  tasks: number
  icon: string
}

export interface StatItem {
  id: number
  title: string
  value: string
  change: string
  description: string
  icon: string
}