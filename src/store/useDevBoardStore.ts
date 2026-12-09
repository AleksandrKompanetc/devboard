import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { RoadmapItem, Tool, Project, LearningStatus, Stats } from '../types'
import { initialRoadmap, initialTools, initialProjects } from '../data/initialData'

export const useDevBoardStore = create<DevBoardState>()(
  persist()
)

