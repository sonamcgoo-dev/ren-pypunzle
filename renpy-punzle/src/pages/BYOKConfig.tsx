import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useBYOKStore } from '../store/byokStore'
import { 
  KeyIcon, 
  PlusIcon, 
  TrashIcon, 
  CheckIcon, 
  XIcon,
  DollarSignIcon,
  ZapIcon,
  BarChart3Icon
} from 'lucide-react'

const BYOKConfig: React.FC = () => {
  const { 
    customEndpoints, 
    costTracking, 
    addEndpoint, 
    removeEndpoint, 
    updateEndpoint, 
    testEndpoint,
    trackCost,
    resetCostTracking,
    getCostReport 
  } = useBYOKStore()
  
  const [showAddForm, setShowAddForm] = useState(false)
  const [testingEndpoint, setTestingEndpoint] = useState<string | null>(null)
  const [testResults, setTestResults] = useState<Record<string, boolean>>({})
  
  const [newEndpoint, setNewEndpoint] = useState({
    name: '',
    url: '',
    method: 'POST' as 'GET' | 'POST' | 'PUT' | 'DELETE',
    headers: {} as Record<string, string>,
    auth_type: 'none' as 'none' | 'bearer' | 'basic' | 'api_key',
    auth_value: '',
    rate_limit: 0,
    cost_per_request: 0,
    cost_per_token: 0,
    enabled: true
  })

  const handleAddEndpoint = () => {
    if (!newEndpoint.name || !newEndpoint.url) return
    
    addEndpoint(newEndpoint)
    setNewEndpoint({
      name: '',
      url: '',
      method: 'POST',
      headers: {},
      auth_type: 'none',
      auth_value: '',
      rate_limit: 0,
      cost_per_request: 0,
      cost_per_token: 0,
      enabled: true
    })
    setShowAddForm(false)
  }

  const handleTestEndpoint = async (id: string) => {
    setTestingEndpoint(id)
    const result = await testEndpoint(id)
    setTestResults(prev => ({ ...prev, [id]: result }))
    setTestingEndpoint(null)
  }

  const costReport = getCostReport()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">BYOK Configuration</h1>
        <p className="text-gray-400">Bring Your Own Key - Configure custom AI endpoints and track costs</p>
      </div>

      {/* Cost Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <DollarSignIcon className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-2xl font-bold text-white">${costReport.total_cost.toFixed(2)}</p>
              <p className="text-sm text-gray-400">Total Cost</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <ZapIcon className="w-8 h-8 text-blue-400" />
            <div>
              <p className="text-2xl font-bold text-white">{costReport.requests_made}</p>
              <p className="text-sm text-gray-400">Requests Made</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <BarChart3Icon className="w-8 h-8 text-purple-400" />
            <div>
              <p className="text-2xl font-bold text-white">{costReport.tokens_used.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Tokens Used</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <KeyIcon className="w-8 h-8 text-yellow-400" />
            <div>
              <p className="text-2xl font-bold text-white">{customEndpoints.length}</p>
              <p className="text-sm text-gray-400">Active Endpoints</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      {Object.keys(costReport.breakdown).length > 0 && (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Cost Breakdown by Endpoint</h2>
          <div className="space-y-3">
            {Object.entries(costReport.breakdown).map(([endpointId, data]) => {
              const endpoint = customEndpoints.find(e => e.id === endpointId)
              return (
                <div key={endpointId} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{endpoint?.name || 'Unknown'}</p>
                    <p className="text-sm text-gray-400">{data.requests} requests • {data.tokens.toLocaleString()} tokens</p>
                  </div>
                  <p className="text-lg font-bold text-green-400">${data.cost.toFixed(2)}</p>
                </div>
              )
            })}
          </div>
          <button
            onClick={resetCostTracking}
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Reset Cost Tracking
          </button>
        </div>
      )}

      {/* Custom Endpoints */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Custom API Endpoints</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            Add Endpoint
          </button>
        </div>

        {showAddForm && (
          <div className="mb-6 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold text-white mb-4">Add New Endpoint</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  value={newEndpoint.name}
                  onChange={(e) => setNewEndpoint({ ...newEndpoint, name: e.target.value })}
                  placeholder="My Custom API"
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-300 mb-2">URL</label>
                <input
                  type="text"
                  value={newEndpoint.url}
                  onChange={(e) => setNewEndpoint({ ...newEndpoint, url: e.target.value })}
                  placeholder="https://api.example.com/v1/generate"
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-300 mb-2">Method</label>
                <select
                  value={newEndpoint.method}
                  onChange={(e) => setNewEndpoint({ ...newEndpoint, method: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm text-gray-300 mb-2">Auth Type</label>
                <select
                  value={newEndpoint.auth_type}
                  onChange={(e) => setNewEndpoint({ ...newEndpoint, auth_type: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="none">None</option>
                  <option value="bearer">Bearer Token</option>
                  <option value="basic">Basic Auth</option>
                  <option value="api_key">API Key</option>
                </select>
              </div>
              
              {newEndpoint.auth_type !== 'none' && (
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-300 mb-2">Auth Value</label>
                  <input
                    type="password"
                    value={newEndpoint.auth_value}
                    onChange={(e) => setNewEndpoint({ ...newEndpoint, auth_value: e.target.value })}
                    placeholder="Your API key or token"
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm text-gray-300 mb-2">Cost per Request ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newEndpoint.cost_per_request}
                  onChange={(e) => setNewEndpoint({ ...newEndpoint, cost_per_request: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-300 mb-2">Cost per 1K Tokens ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newEndpoint.cost_per_token}
                  onChange={(e) => setNewEndpoint({ ...newEndpoint, cost_per_token: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleAddEndpoint}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                <CheckIcon className="w-4 h-4" />
                Add Endpoint
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
              >
                <XIcon className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Endpoints List */}
        <div className="space-y-3">
          {customEndpoints.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No custom endpoints configured</p>
          ) : (
            customEndpoints.map((endpoint) => (
              <div key={endpoint.id} className="p-4 bg-gray-700 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-white font-semibold">{endpoint.name}</h3>
                      {endpoint.enabled ? (
                        <span className="px-2 py-0.5 bg-green-600 text-white text-xs rounded">Active</span>
                      ) : (
                        <span className="px-2 py-0.5 bg-gray-600 text-white text-xs rounded">Inactive</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 mb-1">{endpoint.method} {endpoint.url}</p>
                    <div className="flex gap-4 text-xs text-gray-500">
                      <span>Auth: {endpoint.auth_type}</span>
                      {endpoint.cost_per_request > 0 && <span>Cost/req: ${endpoint.cost_per_request}</span>}
                      {endpoint.cost_per_token > 0 && <span>Cost/1K tokens: ${endpoint.cost_per_token}</span>}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleTestEndpoint(endpoint.id)}
                      disabled={testingEndpoint === endpoint.id}
                      className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                      {testingEndpoint === endpoint.id ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ZapIcon className="w-4 h-4" />
                      )}
                    </button>
                    
                    <button
                      onClick={() => updateEndpoint(endpoint.id, { enabled: !endpoint.enabled })}
                      className="p-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
                    >
                      {endpoint.enabled ? (
                        <CheckIcon className="w-4 h-4" />
                      ) : (
                        <XIcon className="w-4 h-4" />
                      )}
                    </button>
                    
                    <button
                      onClick={() => removeEndpoint(endpoint.id)}
                      className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {testResults[endpoint.id] !== undefined && (
                  <div className={`mt-2 text-sm ${testResults[endpoint.id] ? 'text-green-400' : 'text-red-400'}`}>
                    {testResults[endpoint.id] ? '✓ Connection successful' : '✗ Connection failed'}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default BYOKConfig
