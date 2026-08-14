import { create } from 'zustand'

interface AIModel {
  name: string
  provider: 'local' | 'cloud'
  api_endpoint?: string
  model_id: string
  available: boolean
}

interface AIConfig {
  ollama_url: string
  openai_api_key?: string
  anthropic_api_key?: string
  huggingface_api_key?: string
  preferred_models: {
    story: string
    image: string
    audio: string
  }
}

interface AIState {
  availableModels: AIModel[]
  config: AIConfig
  isLoading: boolean
  setAvailableModels: (models: AIModel[]) => void
  updateConfig: (config: Partial<AIConfig>) => void
  setLoading: (loading: boolean) => void
  testConnection: (modelName: string) => Promise<boolean>
}

export const useAIStore = create<AIState>((set, get) => ({
  availableModels: [],
  config: {
    ollama_url: 'http://localhost:11434',
    preferred_models: {
      story: 'llama3',
      image: 'stable-diffusion',
      audio: 'musicgen'
    }
  },
  isLoading: false,
  
  setAvailableModels: (models) => set({ availableModels: models }),
  
  updateConfig: (newConfig) => set((state) => ({
    config: { ...state.config, ...newConfig }
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  testConnection: async (modelName) => {
    set({ isLoading: true })
    try {
      const { invoke } = await import('@tauri-apps/api/tauri')
      const result = await invoke('test_ai_connection', { modelName })
      set({ isLoading: false })
      return result as boolean
    } catch (error) {
      set({ isLoading: false })
      console.error('Connection test failed:', error)
      return false
    }
  }
}))
