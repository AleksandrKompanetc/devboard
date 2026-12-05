export type LearningStatus = 'not-started' | 'in-progress' | 'completed'

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  category: 'fundamentals' | 'containers' | 'cicd' | 'cloud' | 'orchestration' | 'iac' | 'observability';
  status: LearningStatus;
  estimatedHours: number;
  order: number;
}

export interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  status: LearningStatus;
  officialDocs: string;
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'idea' | 'in-progress' | 'done';
  technologies: string[];
  githubUrl?: string;
  createdAt: string;
}

export interface Stats {
  totalRoadmapItems: number;
  completedRoadmapItems: number;
  totalTools: number;
  masteredTools: number;
  totalProjects: number;
  completedProjects: number;
}