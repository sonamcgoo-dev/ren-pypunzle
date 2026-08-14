import { create } from 'zustand'

interface CustomAPIEndpoint {
  id: string
  name: string
  url: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers: Record<string, string>
  auth_type: 'none' | 'bearer' | 'basic' | 'api_key'
  auth_value?: string
  rate_limit?: number
  cost_per_request?: number
  cost_per_token?: number
  enabled: boolean
}

interface CostTracking {
  total_cost: number
  requests_made: number
  tokens_used: number
  breakdown: Record<string, { cost: number; requests: number; tokens: number }>
}

interface BYOKState {
  customEndpoints: CustomAPIEndpoint[]
  costTracking: CostTracking
  selectedEndpoint: string | null
  addEndpoint: (endpoint: Omit<CustomAPIEndpoint, 'id'>) => void
  removeEndpoint: (id: string) => void
  updateEndpoint: (id: string, updates: Partial<CustomAPIEndpoint>) => void
  selectEndpoint: (id: string | null) => void
  testEndpoint: (id: string) => Promise<boolean>
  trackCost: (endpointId: string, cost: number, tokens: number) => void
  resetCostTracking: () => void
  getCostReport: () => CostTracking
}

export const useBYOKStore = create<BYOKState>((set, get) => ({
  customEndpoints: [],
  costTracking: {
    total_cost: 0,
    requests_made: 0,
    tokens_used: 0,
    breakdown: {}
  },
  selectedEndpoint: null,
  
  addEndpoint: (endpoint) => {
    const newEndpoint: CustomAPIEndpoint = {
      ...endpoint,
      id: `endpoint_${Date.now()}`
    }
    set((state) => ({
      customEndpoints: [...state.customEndpoints, newEndpoint]
    }))
  },
  
  removeEndpoint: (id) => {
    set((state) => ({
      customEndpoints: state.customEndpoints.filter(e => e.id !== id),
      selectedEndpoint: state.selectedEndpoint === id ? null : state.selectedEndpoint
    }))
  },
  
  updateEndpoint: (id, updates) => {
    set((state) => ({
      customEndpoints: state.customEndpoints.map(e => 
        e.id === id ? { ...e, ...updates } : e
      )
    }))
  },
  
  selectEndpoint: (id) => {
    set({ selectedEndpoint: id })
  },
  
  testEndpoint: async (id) => {
    const endpoint = get().customEndpoints.find(e => e.id === id)
    if (!endpoint) return false
    
    try {
      const response = await fetch(endpoint.url, {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
          ...endpoint.headers,
          ...(endpoint.auth_type === 'bearer' && endpoint.auth_value ? {
            'Authorization': `Bearer ${endpoint.auth_value}`
          } : {}),
          ...(endpoint.auth_type === 'api_key' && endpoint.auth_value ? {
            'X-API-Key': endpoint.auth_value
          } : {})
        }
      })
      
      return response.ok
    } catch (error) {
      console.error('Endpoint test failed:', error)
      return false
    }
  },
  
  trackCost: (endpointId, cost, tokens) => {
    set((state) => {
      const currentBreakdown = state.costTracking.breakdown[endpointId] || { cost: 0, requests: 0, tokens: 0 }
      
      return {
        costTracking: {
          total_cost: state.costTracking.total_cost + cost,
          requests_made: state.costTracking.requests_made + 1,
          tokens_used: state.costTracking.tokens_used + tokens,
          breakdown: {
            ...state.costTracking.breakdown,
            [endpointId]: {
              cost: currentBreakdown.cost + cost,
              requests: currentBreakdown.requests + 1,
              tokens: currentBreakdown.tokens + tokens
            }
          }
        }
      }
    })
  },
  
  resetCostTracking: () => {
    set({
      costTracking: {
        total_cost: 0,
        requests_made: 0,
        tokens_used: 0,
        breakdown: {}
      }
    })
  },
  
  getCostReport: () => {
    return get().costTracking
  }
}))
