import React, { useState } from 'react'
import { useWorkspaceStore } from '../store/workspaceStore'
import { useProjectStore } from '../store/projectStore'
import { 
  FolderIcon, 
  PlusIcon, 
  TrashIcon, 
  SettingsIcon,
  ClockIcon,
  LayersIcon,
  PlayIcon,
  XIcon
} from 'lucide-react'

const WorkspaceManager: React.FC = () => {
  const { 
    currentWorkspace, 
    workspaces, 
    batchOperations, 
    recentProjects,
    createWorkspace, 
    switchWorkspace, 
    deleteWorkspace,
    updateWorkspaceSettings,
    addProjectToWorkspace,
    removeProjectFromWorkspace,
    addRecentProject,
    clearRecentProjects,
    createBatchOperation,
    completeBatchOperation,
    cancelBatchOperation,
    clearCompletedOperations
  } = useWorkspaceStore()
  
  const { currentProject } = useProjectStore()
  
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newWorkspaceName, setNewWorkspaceName] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [batchName, setBatchName] = useState('')
  const [batchType, setBatchType] = useState<'generate' | 'process' | 'convert' | 'export'>('generate')

  const handleCreateWorkspace = () => {
    if (!newWorkspaceName.trim()) return
    createWorkspace(newWorkspaceName)
    setNewWorkspaceName('')
    setShowCreateForm(false)
  }

  const handleStartBatchOperation = () => {
    if (!batchName.trim() || !currentWorkspace) return
    
    // Simulate batch operation
    const operationId = createBatchOperation(batchName, batchType, [])
    
    // Simulate progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      if (progress >= 100) {
        clearInterval(interval)
        completeBatchOperation(operationId, true)
      } else {
        // Update progress would be handled by the store
      }
    }, 500)
    
    setBatchName('')
  }

  const runningOperations = batchOperations.filter(op => op.status === 'running' || op.status === 'pending')
  const completedOperations = batchOperations.filter(op => op.status === 'completed' || op.status === 'failed')

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Workspace Manager</h1>
        <p className="text-gray-400">Manage workspaces, batch operations, and project organization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Workspaces */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <LayersIcon className="w-5 h-5" />
                Workspaces
              </h2>
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <PlusIcon className="w-5 h-5" />
                New Workspace
              </button>
            </div>

            {showCreateForm && (
              <div className="mb-4 p-4 bg-gray-700 rounded-lg">
                <input
                  type="text"
                  value={newWorkspaceName}
                  onChange={(e) => setNewWorkspaceName(e.target.value)}
                  placeholder="Workspace name..."
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-2"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleCreateWorkspace}
                    className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="flex-1 px-3 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {workspaces.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No workspaces created yet</p>
              ) : (
                workspaces.map((workspace) => (
                  <div
                    key={workspace.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      currentWorkspace?.id === workspace.id
                        ? 'bg-purple-900/30 border-purple-500'
                        : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <FolderIcon className="w-5 h-5 text-purple-400" />
                          <h3 className="text-white font-semibold">{workspace.name}</h3>
                          {currentWorkspace?.id === workspace.id && (
                            <span className="px-2 py-0.5 bg-green-600 text-white text-xs rounded">Active</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{workspace.projects.length} projects</p>
                        <p className="text-xs text-gray-500">
                          Last opened: {new Date(workspace.last_opened).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2">
                        {currentWorkspace?.id !== workspace.id && (
                          <button
                            onClick={() => switchWorkspace(workspace.id)}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
                          >
                            Switch
                          </button>
                        )}
                        <button
                          onClick={() => deleteWorkspace(workspace.id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Projects */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <ClockIcon className="w-5 h-5" />
                Recent Projects
              </h2>
              {recentProjects.length > 0 && (
                <button
                  onClick={clearRecentProjects}
                  className="text-sm text-gray-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {recentProjects.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No recent projects</p>
            ) : (
              <div className="space-y-2">
                {recentProjects.map((project, index) => (
                  <div key={index} className="p-3 bg-gray-700 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FolderIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-white text-sm">{project}</span>
                    </div>
                    <button className="text-purple-400 hover:text-purple-300 text-sm">
                      Open
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Current Workspace Details */}
        <div>
          {currentWorkspace ? (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Current Workspace</h2>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  <SettingsIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">Name</h3>
                  <p className="text-gray-300">{currentWorkspace.name}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">Projects</h3>
                  <div className="space-y-2">
                    {currentWorkspace.projects.length === 0 ? (
                      <p className="text-gray-500 text-sm">No projects in workspace</p>
                    ) : (
                      currentWorkspace.projects.map((project, index) => (
                        <div key={index} className="p-2 bg-gray-700 rounded flex items-center justify-between">
                          <span className="text-white text-sm">{project}</span>
                          <button
                            onClick={() => removeProjectFromWorkspace(project)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <XIcon className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                  {currentProject && !currentWorkspace.projects.includes(currentProject.path) && (
                    <button
                      onClick={() => addProjectToWorkspace(currentProject.path)}
                      className="mt-2 w-full px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors"
                    >
                      Add Current Project
                    </button>
                  )}
                </div>

                {showSettings && (
                  <div className="pt-4 border-t border-gray-700">
                    <h3 className="text-sm font-semibold text-white mb-3">Settings</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Auto Save</span>
                        <button className={`w-10 h-6 rounded-full relative ${currentWorkspace.settings.auto_save ? 'bg-purple-600' : 'bg-gray-600'}`}>
                          <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${currentWorkspace.settings.auto_save ? 'right-1' : 'left-1'}`} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Word Wrap</span>
                        <button className={`w-10 h-6 rounded-full relative ${currentWorkspace.settings.word_wrap ? 'bg-purple-600' : 'bg-gray-600'}`}>
                          <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${currentWorkspace.settings.word_wrap ? 'right-1' : 'left-1'}`} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Minimap</span>
                        <button className={`w-10 h-6 rounded-full relative ${currentWorkspace.settings.minimap ? 'bg-purple-600' : 'bg-gray-600'}`}>
                          <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${currentWorkspace.settings.minimap ? 'right-1' : 'left-1'}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">Current Workspace</h2>
              <p className="text-gray-500 text-center py-8">No workspace selected</p>
            </div>
          )}

          {/* Batch Operations */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <PlayIcon className="w-5 h-5" />
              Batch Operations
            </h2>

            <div className="space-y-3 mb-4">
              <input
                type="text"
                value={batchName}
                onChange={(e) => setBatchName(e.target.value)}
                placeholder="Operation name..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <select
                value={batchType}
                onChange={(e) => setBatchType(e.target.value as any)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="generate">Generate Content</option>
                <option value="process">Process Files</option>
                <option value="convert">Convert Format</option>
                <option value="export">Export Projects</option>
              </select>
              <button
                onClick={handleStartBatchOperation}
                disabled={!batchName.trim()}
                className="w-full px-3 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
              >
                Start Batch Operation
              </button>
            </div>

            {/* Running Operations */}
            {runningOperations.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-white mb-2">Running</h3>
                <div className="space-y-2">
                  {runningOperations.map((op) => (
                    <div key={op.id} className="p-3 bg-blue-900/30 border border-blue-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white text-sm font-medium">{op.name}</span>
                        <button
                          onClick={() => cancelBatchOperation(op.id)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${op.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{op.completed_items}/{op.total_items} items</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completed Operations */}
            {completedOperations.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-white">Completed</h3>
                  <button
                    onClick={clearCompletedOperations}
                    className="text-xs text-gray-400 hover:text-white"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-2">
                  {completedOperations.map((op) => (
                    <div key={op.id} className={`p-3 rounded-lg border ${
                      op.status === 'completed' 
                        ? 'bg-green-900/30 border-green-700' 
                        : 'bg-red-900/30 border-red-700'
                    }`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white text-sm font-medium">{op.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          op.status === 'completed' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                        }`}>
                          {op.status}
                        </span>
                      </div>
                      {op.errors.length > 0 && (
                        <div className="text-xs text-red-400">
                          {op.errors.length} errors
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkspaceManager
