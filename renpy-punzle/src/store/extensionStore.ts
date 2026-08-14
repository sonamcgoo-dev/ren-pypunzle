import { create } from 'zustand'

interface Extension {
  id: string
  name: string
  version: string
  author: string
  description: string
  enabled: boolean
  capabilities: ExtensionCapability[]
  config: Record<string, any>
  permissions: string[]
}

interface ExtensionCapability {
  type: 'script_generation' | 'image_generation' | 'audio_generation' | 'linting' | 'debugging' | 'custom'
  name: string
  endpoint?: string
  method?: string
  config_schema?: Record<string, any>
}

interface ExtensionTask {
  id: string
  extension_id: string
  capability: string
  input: any
  status: 'pending' | 'processing' | 'completed' | 'failed'
  result?: any
  error?: string
  created_at: string
  completed_at?: string
}

interface ExtensionState {
  extensions: Extension[]
  tasks: ExtensionTask[]
  installedExtensions: string[]
  addExtension: (extension: Omit<Extension, 'id'>) => void
  removeExtension: (id: string) => void
  enableExtension: (id: string) => void
  disableExtension: (id: string) => void
  updateExtensionConfig: (id: string, config: Record<string, any>) => void
  executeCapability: (extensionId: string, capability: string, input: any) => Promise<any>
  getTasks: (extensionId?: string) => ExtensionTask[]
  installExtension: (manifestUrl: string) => Promise<Extension>
  uninstallExtension: (id: string) => void
}

export const useExtensionStore = create<ExtensionState>((set, get) => ({
  extensions: [],
  tasks: [],
  installedExtensions: [],
  
  addExtension: (extension) => {
    const newExtension: Extension = {
      ...extension,
      id: `ext_${Date.now()}`
    }
    set((state) => ({
      extensions: [...state.extensions, newExtension],
      installedExtensions: [...state.installedExtensions, newExtension.id]
    }))
  },
  
  removeExtension: (id) => {
    set((state) => ({
      extensions: state.extensions.filter(e => e.id !== id),
      installedExtensions: state.installedExtensions.filter(eId => eId !== id)
    }))
  },
  
  enableExtension: (id) => {
    set((state) => ({
      extensions: state.extensions.map(e => 
        e.id === id ? { ...e, enabled: true } : e
      )
    }))
  },
  
  disableExtension: (id) => {
    set((state) => ({
      extensions: state.extensions.map(e => 
        e.id === id ? { ...e, enabled: false } : e
      )
    }))
  },
  
  updateExtensionConfig: (id, config) => {
    set((state) => ({
      extensions: state.extensions.map(e => 
        e.id === id ? { ...e, config: { ...e.config, ...config } } : e
      )
    }))
  },
  
  executeCapability: async (extensionId, capability, input) => {
    const extension = get().extensions.find(e => e.id === extensionId)
    if (!extension || !extension.enabled) {
      throw new Error('Extension not found or disabled')
    }
    
    const cap = extension.capabilities.find(c => c.name === capability)
    if (!cap) {
      throw new Error('Capability not found')
    }
    
    const taskId = `task_${Date.now()}`
    
    // Create task
    const task: ExtensionTask = {
      id: taskId,
      extension_id: extensionId,
      capability,
      input,
      status: 'pending',
      created_at: new Date().toISOString()
    }
    
    set((state) => ({
      tasks: [...state.tasks, task]
    }))
    
    try {
      // Update task to processing
      set((state) => ({
        tasks: state.tasks.map(t => 
          t.id === taskId ? { ...t, status: 'processing' } : t
        )
      }))
      
      // Execute the capability
      const result = await executeExtensionCall(extension, cap, input)
      
      // Update task to completed
      set((state) => ({
        tasks: state.tasks.map(t => 
          t.id === taskId ? { 
            ...t, 
            status: 'completed', 
            result,
            completed_at: new Date().toISOString() 
          } : t
        )
      }))
      
      return result
    } catch (error) {
      // Update task to failed
      set((state) => ({
        tasks: state.tasks.map(t => 
          t.id === taskId ? { 
            ...t, 
            status: 'failed', 
            error: error as string,
            completed_at: new Date().toISOString() 
          } : t
        )
      }))
      
      throw error
    }
  },
  
  getTasks: (extensionId) => {
    const tasks = get().tasks
    return extensionId 
      ? tasks.filter(t => t.extension_id === extensionId)
      : tasks
  },
  
  installExtension: async (manifestUrl) => {
    try {
      const response = await fetch(manifestUrl)
      const manifest = await response.json()
      
      const newExtension: Extension = {
        id: `ext_${Date.now()}`,
        name: manifest.name,
        version: manifest.version,
        author: manifest.author,
        description: manifest.description,
        enabled: true,
        capabilities: manifest.capabilities || [],
        config: manifest.config || {},
        permissions: manifest.permissions || []
      }
      
      set((state) => ({
        extensions: [...state.extensions, newExtension],
        installedExtensions: [...state.installedExtensions, newExtension.id]
      }))
      
      return newExtension
    } catch (error) {
      console.error('Extension installation failed:', error)
      throw error
    }
  },
  
  uninstallExtension: (id) => {
    set((state) => ({
      extensions: state.extensions.filter(e => e.id !== id),
      installedExtensions: state.installedExtensions.filter(eId => eId !== id),
      tasks: state.tasks.filter(t => t.extension_id !== id)
    }))
  }
}))

async function executeExtensionCall(extension: Extension, capability: ExtensionCapability, input: any): Promise<any> {
  if (!capability.endpoint) {
    throw new Error('Capability endpoint not configured')
  }
  
  const config = {
    ...extension.config,
    ...capability.config_schema
  }
  
  const response = await fetch(capability.endpoint, {
    method: capability.method || 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...config.headers
    },
    body: JSON.stringify({
      ...input,
      config,
      extension_id: extension.id
    })
  })
  
  if (!response.ok) {
    throw new Error(`Extension call failed: ${response.statusText}`)
  }
  
  return response.json()
}
