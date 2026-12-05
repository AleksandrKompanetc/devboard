export type LearningStatus = 'not-started' | 'in-progress' | 'completed'

export interface RoadMapItem {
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