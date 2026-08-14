import React, { useState, useEffect, useCallback } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useAIStore } from '../store/aiStore'
import { 
  SettingsIcon, 
  CpuIcon, 
  KeyIcon, 
  CheckIcon, 
  RefreshCwIcon,
  SaveIcon
} from 'lucide-react'

const Settings: React.FC = () => {
  const { config, updateConfig, testConnection, isLoading } = useAIStore()
  const [localModels, setLocalModels] = useState<string[]>([])
  const [testResults, setTestResults] = useState<Record<string, boolean>>({})

  useEffect(() => {
    loadAvailableModels()
  }, [loadAvailableModels])

  const loadAvailableModels = useCallback(async () => {
    try {
      const models = await invoke('list_ai_models') as string[]
      setLocalModels(models.filter(m => m.startsWith('llama') || m.startsWith('mistral')))
    } catch (err) {
      console.error('Failed to load models:', err)
    }
  }, [])

  const handleTestConnection = async (modelName: string) => {
    const result = await testConnection(modelName)
    setTestResults(prev => ({ ...prev, [modelName]: result }))
  }

  const handleSaveConfig = () => {
    // In a real implementation, this would save to a config file
    console.log('Saving config:', config)
    alert('Configuration saved!')
  }

  const aiProviders = [
    { id: 'ollama', name: 'Ollama (Local)', icon: CpuIcon, color: 'bg-green-600' },
    { id: 'openai', name: 'OpenAI', icon: KeyIcon, color: 'bg-blue-600' },
    { id: 'anthropic', name: 'Anthropic', icon: KeyIcon, color: 'bg-purple-600' },
    { id: 'huggingface', name: 'Hugging Face', icon: KeyIcon, color: 'bg-yellow-600' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Configure AI models and application preferences</p>
      </div>

      <div className="space-y-6">
        {/* AI Configuration */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <CpuIcon className="w-6 h-6 text-purple-400" />
            AI Model Configuration
          </h2>

          <div className="space-y-6">
            {/* Ollama Configuration */}
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Ollama (Local Models)</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Ollama Server URL</label>
                  <input
                    type="text"
                    value={config.ollama_url}
                    onChange={(e) => updateConfig({ ollama_url: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Available Local Models</label>
                  <div className="flex flex-wrap gap-2">
                    {localModels.length === 0 ? (
                      <p className="text-sm text-gray-500">No local models found. Make sure Ollama is running.</p>
                    ) : (
                      localModels.map(model => (
                        <div
                          key={model}
                          className="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-lg"
                        >
                          <span className="text-sm text-white">{model}</span>
                          {testResults[model] !== undefined && (
                            testResults[model] ? (
                              <CheckIcon className="w-4 h-4 text-green-500" />
                            ) : (
                              <span className="w-4 h-4 rounded-full bg-red-500" />
                            )
                          )}
                          <button
                            onClick={() => handleTestConnection(model)}
                            disabled={isLoading}
                            className="text-xs text-purple-400 hover:text-purple-300"
                          >
                            Test
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <button
                  onClick={loadAvailableModels}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
                >
                  <RefreshIcon className="w-4 h-4" />
                  Refresh Models
                </button>
              </div>
            </div>

            {/* Cloud API Configuration */}
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-lg font-medium text-white mb-3">Cloud API Keys</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">OpenAI API Key</label>
                  <input
                    type="password"
                    value={config.openai_api_key || ''}
                    onChange={(e) => updateConfig({ openai_api_key: e.target.value })}
                    placeholder="sk-..."
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Anthropic API Key</label>
                  <input
                    type="password"
                    value={config.anthropic_api_key || ''}
                    onChange={(e) => updateConfig({ anthropic_api_key: e.target.value })}
                    placeholder="sk-ant-..."
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Hugging Face API Key</label>
                  <input
                    type="password"
                    value={config.huggingface_api_key || ''}
                    onChange={(e) => updateConfig({ huggingface_api_key: e.target.value })}
                    placeholder="hf_..."
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Preferred Models */}
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-lg font-medium text-white mb-3">Preferred Models</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Story Generation</label>
                  <select
                    value={config.preferred_models.story}
                    onChange={(e) => updateConfig({ 
                      preferred_models: { 
                        ...config.preferred_models, 
                        story: e.target.value 
                      } 
                    })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="llama3">LLaMA 3 (Local)</option>
                    <option value="gpt-4">GPT-4 (Cloud)</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo (Cloud)</option>
                    <option value="claude-3-opus">Claude 3 Opus (Cloud)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Image Generation</label>
                  <select
                    value={config.preferred_models.image}
                    onChange={(e) => updateConfig({ 
                      preferred_models: { 
                        ...config.preferred_models, 
                        image: e.target.value 
                      } 
                    })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="stable-diffusion">Stable Diffusion (Local)</option>
                    <option value="dall-e-3">DALL-E 3 (Cloud)</option>
                    <option value="midjourney">Midjourney (Cloud)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Audio Generation</label>
                  <select
                    value={config.preferred_models.audio}
                    onChange={(e) => updateConfig({ 
                      preferred_models: { 
                        ...config.preferred_models, 
                        audio: e.target.value 
                      } 
                    })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="musicgen">MusicGen (Local)</option>
                    <option value="audioldm">AudioLDM (Local)</option>
                    <option value="elevenlabs">ElevenLabs (Cloud)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Application Settings */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-purple-400" />
            Application Settings
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Dark Mode</h3>
                <p className="text-sm text-gray-400">Use dark theme for the interface</p>
              </div>
              <button className="w-12 h-6 bg-purple-600 rounded-full relative">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Auto-save Projects</h3>
                <p className="text-sm text-gray-400">Automatically save project changes</p>
              </div>
              <button className="w-12 h-6 bg-purple-600 rounded-full relative">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Developer Mode</h3>
                <p className="text-sm text-gray-400">Enable additional debugging features</p>
              </div>
              <button className="w-12 h-6 bg-gray-600 rounded-full relative">
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
              </button>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Default Project Location</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="C:\Users\YourName\Documents\RenPyProjects"
                  className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors">
                  Browse
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSaveConfig}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
          >
            <SaveIcon className="w-5 h-5" />
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
