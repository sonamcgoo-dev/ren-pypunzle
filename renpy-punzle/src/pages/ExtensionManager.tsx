import React, { useState } from 'react'
import { useExtensionStore } from '../store/extensionStore'
import { 
  PuzzleIcon, 
  PlusIcon, 
  TrashIcon, 
  CheckIcon, 
  XIcon,
  DownloadIcon,
  PlayIcon,
  SettingsIcon,
  TerminalIcon
} from 'lucide-react'

const ExtensionManager: React.FC = () => {
  const { 
    extensions, 
    tasks, 
    addExtension, 
    removeExtension, 
    enableExtension, 
    disableExtension,
    updateExtensionConfig,
    executeCapability,
    getTasks,
    installExtension,
    uninstallExtension
  } = useExtensionStore()
  
  const [showInstallForm, setShowInstallForm] = useState(false)
  const [manifestUrl, setManifestUrl] = useState('')
  const [selectedExtension, setSelectedExtension] = useState<string | null>(null)
  const [installing, setInstalling] = useState(false)

  const handleInstallExtension = async () => {
    if (!manifestUrl.trim()) return
    
    setInstalling(true)
    try {
      await installExtension(manifestUrl)
      setManifestUrl('')
      setShowInstallForm(false)
    } catch (error) {
      console.error('Installation failed:', error)
      alert('Failed to install extension')
    } finally {
      setInstalling(false)
    }
  }

  const handleExecuteCapability = async (extensionId: string, capability: string) => {
    try {
      // This would open a dialog to get input for the capability
      const input = { test: true }
      await executeCapability(extensionId, capability, input)
    } catch (error) {
      console.error('Capability execution failed:', error)
      alert('Failed to execute capability')
    }
  }

  const extensionTasks = selectedExtension ? getTasks(selectedExtension) : tasks

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Extension Manager</h1>
        <p className="text-gray-400">Install and manage extensions to extend functionality</p>
      </div>

      {/* Install Extension */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Install Extension</h2>
          <button
            onClick={() => setShowInstallForm(!showInstallForm)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            Install from URL
          </button>
        </div>

        {showInstallForm && (
          <div className="flex gap-2">
            <input
              type="text"
              value={manifestUrl}
              onChange={(e) => setManifestUrl(e.target.value)}
              placeholder="https://example.com/extension-manifest.json"
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={handleInstallExtension}
              disabled={installing}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
            >
              {installing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Installing...
                </>
              ) : (
                <>
                  <DownloadIcon className="w-4 h-4" />
                  Install
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Extensions List */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">Installed Extensions</h2>
            
            {extensions.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No extensions installed</p>
            ) : (
              <div className="space-y-3">
                {extensions.map((extension) => (
                  <div 
                    key={extension.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      selectedExtension === extension.id 
                        ? 'bg-purple-900/30 border-purple-500' 
                        : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                    }`}
                    onClick={() => setSelectedExtension(extension.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <PuzzleIcon className="w-5 h-5 text-purple-400" />
                          <h3 className="text-white font-semibold">{extension.name}</h3>
                          <span className="text-xs text-gray-400">v{extension.version}</span>
                          {extension.enabled ? (
                            <span className="px-2 py-0.5 bg-green-600 text-white text-xs rounded">Active</span>
                          ) : (
                            <span className="px-2 py-0.5 bg-gray-600 text-white text-xs rounded">Inactive</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{extension.description}</p>
                        <p className="text-xs text-gray-500">by {extension.author}</p>
                        
                        <div className="flex flex-wrap gap-2 mt-3">
                          {extension.capabilities.map((cap, index) => (
                            <span 
                              key={index}
                              className="px-2 py-1 bg-gray-600 text-white text-xs rounded"
                            >
                              {cap.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            extension.enabled ? disableExtension(extension.id) : enableExtension(extension.id)
                          }}
                          className={`p-2 rounded-lg transition-colors ${
                            extension.enabled 
                              ? 'bg-yellow-600 hover:bg-yellow-700' 
                              : 'bg-green-600 hover:bg-green-700'
                          } text-white`}
                        >
                          {extension.enabled ? (
                            <XIcon className="w-4 h-4" />
                          ) : (
                            <CheckIcon className="w-4 h-4" />
                          )}
                        </button>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            uninstallExtension(extension.id)
                          }}
                          className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Extension Details */}
        <div>
          {selectedExtension ? (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              {(() => {
                const extension = extensions.find(e => e.id === selectedExtension)
                if (!extension) return null
                
                return (
                  <>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold text-white">Extension Details</h2>
                      <button
                        onClick={() => setSelectedExtension(null)}
                        className="text-gray-400 hover:text-white"
                      >
                        <XIcon className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-1">Name</h3>
                        <p className="text-gray-300">{extension.name}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-1">Version</h3>
                        <p className="text-gray-300">{extension.version}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-1">Author</h3>
                        <p className="text-gray-300">{extension.author}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-1">Description</h3>
                        <p className="text-gray-300">{extension.description}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-2">Capabilities</h3>
                        <div className="space-y-2">
                          {extension.capabilities.map((cap, index) => (
                            <div key={index} className="p-3 bg-gray-700 rounded-lg">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-white font-medium">{cap.name}</span>
                                <button
                                  onClick={() => handleExecuteCapability(extension.id, cap.name)}
                                  className="p-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                                >
                                  <PlayIcon className="w-3 h-3" />
                                </button>
                              </div>
                              <p className="text-xs text-gray-400">{cap.type}</p>
                              {cap.endpoint && (
                                <p className="text-xs text-gray-500 mt-1">{cap.endpoint}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-2">Permissions</h3>
                        <div className="flex flex-wrap gap-2">
                          {extension.permissions.map((perm, index) => (
                            <span key={index} className="px-2 py-1 bg-yellow-900/30 text-yellow-400 text-xs rounded">
                              {perm}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-2">Configuration</h3>
                        <button className="flex items-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors">
                          <SettingsIcon className="w-4 h-4" />
                          Edit Configuration
                        </button>
                      </div>
                    </div>
                  </>
                )
              })()}
            </div>
          ) : (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-xl font-semibold text-white mb-4">Extension Details</h2>
              <p className="text-gray-500 text-center py-8">Select an extension to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Task History */}
      {extensionTasks.length > 0 && (
        <div className="mt-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Task History</h2>
          <div className="space-y-2">
            {extensionTasks.map((task) => (
              <div key={task.id} className="p-3 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white font-medium">{task.capability}</span>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    task.status === 'completed' ? 'bg-green-600 text-white' :
                    task.status === 'failed' ? 'bg-red-600 text-white' :
                    task.status === 'processing' ? 'bg-blue-600 text-white' :
                    'bg-gray-600 text-white'
                  }`}>
                    {task.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400">
                  {new Date(task.created_at).toLocaleString()}
                  {task.completed_at && ` • Completed: ${new Date(task.completed_at).toLocaleString()}`}
                </p>
                {task.error && (
                  <p className="text-xs text-red-400 mt-1">{task.error}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ExtensionManager
