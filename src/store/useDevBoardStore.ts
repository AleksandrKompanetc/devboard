import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { RoadmapItem, Tool, Project, LearningStatus, Stats } from '../types'
import { initialRoadmap, initialTools, initialProjects } from '../data/initialData'

interface DevBoardState {
  roadmap: RoadmapItem[];
  tools: Tool[];
  projects: Project[];

  updateRoadmapStatus: (id: string, status: LearningStatus) => void;
  updateToolStatus: (id: string, status: LearningStatus) => void;
  addProject: (project: Omit<Project, 'id' | 'status'>) => void;
  updateProjectStatus: (id: string, status: Project['status']) => void;
  deleteProject: (id: string) => void;

  getStats: () => Stats
}


export const useDevBoardStore = create<DevBoardState>()(
  persist(
    (set, get) => ({

    })
  )
)

