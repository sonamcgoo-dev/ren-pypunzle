import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useNavigate } from 'react-router-dom'
import { useProjectStore } from '../store/projectStore'
import { PlusIcon, CheckIcon } from 'lucide-react'

const ProjectCreator: React.FC = () => {
  const navigate = useNavigate()
  const { setCurrentProject } = useProjectStore()
  const [projectName, setProjectName] = useState('')
  const [basePath, setBasePath] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleCreateProject = async () => {
    if (!projectName.trim()) {
      setError('Project name is required')
      return
    }

    if (!basePath.trim()) {
      setError('Base path is required')
      return
    }

    setIsCreating(true)
    setError('')

    try {
      const result = await invoke('create_project', { 
        name: projectName, 
        basePath: basePath 
      })
      
      const projectInfo = result as { name: string; path: string; created_at: string }
      setCurrentProject(projectInfo)
      setSuccess(true)
      
      setTimeout(() => {
        navigate('/build-game')
      }, 1500)
    } catch (err) {
      setError(err as string)
    } finally {
      setIsCreating(false)
    }
  }

  const handleSelectBasePath = async () => {
    try {
      const { open } = await import('@tauri-apps/api/dialog')
      const selected = await open({ directory: true })
      if (selected && typeof selected === 'string') {
        setBasePath(selected)
      }
    } catch (err) {
      console.error('Failed to select directory:', err)
    }
  }

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Create New Project</h1>
        <p className="text-gray-400 mb-8">Set up a new Ren\'Py visual novel project</p>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          {success ? (
            <div className="text-center py-8">
              <CheckIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-white mb-2">Project Created!</h2>
              <p className="text-gray-400">Redirecting to game builder...</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="My Visual Novel"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Project Location
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={basePath}
                    onChange={(e) => setBasePath(e.target.value)}
                    placeholder="C:\Users\YourName\Documents\RenPyProjects"
                    className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    onClick={handleSelectBasePath}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
                  >
                    Browse
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                onClick={handleCreateProject}
                disabled={isCreating}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
              >
                {isCreating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Project...
                  </>
                ) : (
                  <>
                    <PlusIcon className="w-5 h-5" />
                    Create Project
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-3">Project Structure</h3>
          <p className="text-sm text-gray-400 mb-3">
            Your project will include:
          </p>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>• Game directory with Ren\'Py structure</li>
            <li>• Assets folders (images, audio, music)</li>
            <li>• Script files and configuration</li>
            <li>• AI-generated content management</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ProjectCreator
