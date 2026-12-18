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
      roadmap: initialRoadmap,
      tools: initialTools,
      projects: initialProjects,

      updateRoadmapStatus: (id, status) =>
        set((state) => ({
          roadmap: state.roadmap.map((item) =>
            item.id === id ? { ...item, status } : item
          ),
        })),
      updateToolStatus: (id, status) =>
        set((state) => ({
          tools: state.tools.map((tool) =>
            tool.id === id ? { ...tool, status } : tool
          ),
        })),
      addProject: (projectData) =>
        set((state) => {
          const newProject: Project = {
            ...projectData,
            id: `proj-${Date.now()}`,
            createdAt: new Date().toISOString(),
            status: 'idea',
          };
          return { 
            projects: [newProject, ...state.projects], 
          };
        }),
      updateProjectStatus: (id, status) =>
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === id ? { ...project, status } : project
          ),
        })),
      
    })
  )
)

