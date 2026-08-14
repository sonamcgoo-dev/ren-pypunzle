import { create } from 'zustand'

interface Character {
  id: string
  name: string
  description: string
  personality: string
  image_path?: string
}

interface Asset {
  id: string
  name: string
  asset_type: string
  path: string
  metadata: any
}

interface Project {
  name: string
  path: string
  created_at: string
}

interface ProjectState {
  currentProject: Project | null
  characters: Character[]
  assets: Asset[]
  setCurrentProject: (project: Project | null) => void
  addCharacter: (character: Character) => void
  addAsset: (asset: Asset) => void
  removeCharacter: (id: string) => void
  removeAsset: (id: string) => void
  clearProject: () => void
}

export const useProjectStore = create<ProjectState>((set) => ({
  currentProject: null,
  characters: [],
  assets: [],
  
  setCurrentProject: (project) => set({ currentProject: project }),
  
  addCharacter: (character) => set((state) => ({
    characters: [...state.characters, character]
  })),
  
  addAsset: (asset) => set((state) => ({
    assets: [...state.assets, asset]
  })),
  
  removeCharacter: (id) => set((state) => ({
    characters: state.characters.filter(c => c.id !== id)
  })),
  
  removeAsset: (id) => set((state) => ({
    assets: state.assets.filter(a => a.id !== id)
  })),
  
  clearProject: () => set({
    currentProject: null,
    characters: [],
    assets: []
  })
}))
