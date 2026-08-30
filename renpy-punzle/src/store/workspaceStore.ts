import { create } from 'zustand'

interface Workspace {
  id: string
  name: string
  projects: string[]
  settings: WorkspaceSettings
  last_opened: string
}

interface WorkspaceSettings {
  theme: 'dark' | 'light'
  font_size: number
  tab_size: number
  auto_save: boolean
  auto_save_interval: number
  word_wrap: boolean
  minimap: boolean
  line_numbers: boolean
}

interface BatchOperation {
  id: string
  name: string
  type: 'generate' | 'process' | 'convert' | 'export'
  status: 'pending' | 'running' | 'completed' | 'failed'
  progress: number
  total_items: number
  completed_items: number
  errors: string[]
  created_at: string
  completed_at?: string
}

interface WorkspaceState {
  currentWorkspace: Workspace | null
  workspaces: Workspace[]
  batchOperations: BatchOperation[]
  recentProjects: string[]
  
  // Workspace management
  createWorkspace: (name: string) => void
  switchWorkspace: (id: string) => void
  deleteWorkspace: (id: string) => void
  updateWorkspaceSettings: (settings: Partial<WorkspaceSettings>) => void
  
  // Project management
  addProjectToWorkspace: (projectPath: string) => void
  removeProjectFromWorkspace: (projectPath: string) => void
  addRecentProject: (projectPath: string) => void
  clearRecentProjects: () => void
  
  // Batch operations
  createBatchOperation: (name: string, type: BatchOperation['type'], items: any[]) => string
  updateBatchProgress: (id: string, progress: number, completed: number) => void
  completeBatchOperation: (id: string, success: boolean, errors?: string[]) => void
  cancelBatchOperation: (id: string) => void
  clearCompletedOperations: () => void
  
  // Quick actions
  saveCurrentWorkspace: () => void
  loadWorkspace: (id: string) => void
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  currentWorkspace: null,
  workspaces: [],
  batchOperations: [],
  recentProjects: [],
  
  createWorkspace: (name) => {
    const newWorkspace: Workspace = {
      id: `workspace_${Date.now()}`,
      name,
      projects: [],
      settings: {
        theme: 'dark',
        font_size: 14,
        tab_size: 4,
        auto_save: true,
        auto_save_interval: 30000,
        word_wrap: true,
        minimap: true,
        line_numbers: true
      },
      last_opened: new Date().toISOString()
    }
    
    set((state) => ({
      workspaces: [...state.workspaces, newWorkspace],
      currentWorkspace: newWorkspace
    }))
  },
  
  switchWorkspace: (id) => {
    const workspace = get().workspaces.find(w => w.id === id)
    if (workspace) {
      set({
        currentWorkspace: { ...workspace, last_opened: new Date().toISOString() }
      })
    }
  },
  
  deleteWorkspace: (id) => {
    set((state) => ({
      workspaces: state.workspaces.filter(w => w.id !== id),
      currentWorkspace: state.currentWorkspace?.id === id ? null : state.currentWorkspace
    }))
  },
  
  updateWorkspaceSettings: (settings) => {
    set((state) => ({
      currentWorkspace: state.currentWorkspace 
        ? { ...state.currentWorkspace, settings: { ...state.currentWorkspace.settings, ...settings } }
        : null
    }))
  },
  
  addProjectToWorkspace: (projectPath) => {
    set((state) => ({
      currentWorkspace: state.currentWorkspace
        ? { ...state.currentWorkspace, projects: [...state.currentWorkspace.projects, projectPath] }
        : null
    }))
  },
  
  removeProjectFromWorkspace: (projectPath) => {
    set((state) => ({
      currentWorkspace: state.currentWorkspace
        ? { ...state.currentWorkspace, projects: state.currentWorkspace.projects.filter(p => p !== projectPath) }
        : null
    }))
  },
  
  addRecentProject: (projectPath) => {
    set((state) => {
      const recent = [projectPath, ...state.recentProjects.filter(p => p !== projectPath)].slice(0, 10)
      return { recentProjects: recent }
    })
  },
  
  clearRecentProjects: () => {
    set({ recentProjects: [] })
  },
  
  createBatchOperation: (name, type, items) => {
    const operation: BatchOperation = {
      id: `batch_${Date.now()}`,
      name,
      type,
      status: 'pending',
      progress: 0,
      total_items: items.length,
      completed_items: 0,
      errors: [],
      created_at: new Date().toISOString()
    }
    
    set((state) => ({
      batchOperations: [...state.batchOperations, operation]
    }))
    return operation.id
  },
  
  updateBatchProgress: (id, progress, completed) => {
    set((state) => ({
      batchOperations: state.batchOperations.map(op =>
        op.id === id
          ? { ...op, progress, completed_items: completed, status: 'running' }
          : op
      )
    }))
  },
  
  completeBatchOperation: (id, success, errors = []) => {
    set((state) => ({
      batchOperations: state.batchOperations.map(op =>
        op.id === id
          ? {
              ...op,
              status: success ? 'completed' : 'failed',
              progress: 100,
              completed_items: op.total_items,
              errors,
              completed_at: new Date().toISOString()
            }
          : op
      )
    }))
  },
  
  cancelBatchOperation: (id) => {
    set((state) => ({
      batchOperations: state.batchOperations.map(op =>
        op.id === id
          ? { ...op, status: 'failed', errors: ['Operation cancelled by user'] }
          : op
      )
    }))
  },
  
  clearCompletedOperations: () => {
    set((state) => ({
      batchOperations: state.batchOperations.filter(op => op.status !== 'completed')
    }))
  },
  
  saveCurrentWorkspace: () => {
    // In a real implementation, this would save to localStorage or a file
    const workspace = get().currentWorkspace
    if (workspace) {
      localStorage.setItem(`workspace_${workspace.id}`, JSON.stringify(workspace))
    }
  },
  
  loadWorkspace: (id) => {
    const saved = localStorage.getItem(`workspace_${id}`)
    if (saved) {
      const workspace = JSON.parse(saved) as Workspace
      set({ currentWorkspace: workspace })
    }
  }
}))
