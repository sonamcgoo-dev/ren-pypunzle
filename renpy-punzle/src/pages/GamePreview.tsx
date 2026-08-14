import React, { useState, useEffect } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useProjectStore } from '../store/projectStore'
import { 
  PlayIcon, 
  RefreshCwIcon, 
  SettingsIcon,
  MaximizeIcon,
  Volume2Icon,
  SubtitlesIcon
} from 'lucide-react'

const GamePreview: React.FC = () => {
  const { currentProject } = useProjectStore()
  const [isRunning, setIsRunning] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [volume, setVolume] = useState(75)
  const [showSubtitles, setShowSubtitles] = useState(true)
  const [currentScene, _setCurrentScene] = useState('start')
  const [consoleOutput, setConsoleOutput] = useState<string[]>([])

  const handleStartGame = async () => {
    if (!currentProject) return

    setIsRunning(true)
    addConsoleLog('Starting Ren\'Py engine...')
    addConsoleLog(`Loading project: ${currentProject.name}`)
    
    // In a real implementation, this would launch the Ren\'Py engine
    // For now, we'll simulate the process
    setTimeout(() => {
      addConsoleLog('Engine started successfully')
      addConsoleLog('Scene loaded: start')
    }, 1000)
  }

  const handleStopGame = () => {
    setIsRunning(false)
    addConsoleLog('Game stopped')
  }

  const handleRestartScene = () => {
    addConsoleLog(`Restarting scene: ${currentScene}`)
  }

  const addConsoleLog = (message: string) => {
    setConsoleOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`])
  }

  if (!currentProject) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <PlayIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-2">No Project Selected</h2>
          <p className="text-gray-400">Please create or open a project first</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Game Preview</h1>
        <p className="text-gray-400">Test your game in real-time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preview Window */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
            {/* Preview Header */}
            <div className="bg-gray-900 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-sm text-gray-400">Ren\'Py Preview</span>
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="text-gray-400 hover:text-white"
              >
                <MaximizeIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Preview Content */}
            <div 
              className={`aspect-video bg-black flex items-center justify-center relative ${
                isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
              }`}
            >
              {isRunning ? (
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-white">Game Running...</p>
                  <p className="text-gray-400 text-sm mt-2">Scene: {currentScene}</p>
                </div>
              ) : (
                <div className="text-center">
                  <PlayIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Click "Start Game" to preview</p>
                </div>
              )}
            </div>

            {/* Preview Controls */}
            <div className="bg-gray-900 px-4 py-3 border-t border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleStartGame}
                    disabled={isRunning}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    <PlayIcon className="w-4 h-4" />
                    {isRunning ? 'Running' : 'Start Game'}
                  </button>
                  
                  <button
                    onClick={handleStopGame}
                    disabled={!isRunning}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    Stop
                  </button>
                  
                  <button
                    onClick={handleRestartScene}
                    disabled={!isRunning}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    <RefreshIcon className="w-4 h-4" />
                    Restart Scene
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  {/* Volume Control */}
                  <div className="flex items-center gap-2">
                    <Volume2Icon className="w-5 h-5 text-gray-400" />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-24"
                    />
                    <span className="text-sm text-gray-400 w-8">{volume}%</span>
                  </div>

                  {/* Subtitles Toggle */}
                  <button
                    onClick={() => setShowSubtitles(!showSubtitles)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                      showSubtitles ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    <SubtitlesIcon className="w-4 h-4" />
                    <span className="text-sm">Subtitles</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Console & Settings */}
        <div className="space-y-6">
          {/* Console Output */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="bg-gray-900 px-4 py-2 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-white">Console Output</h3>
            </div>
            <div className="p-4 h-64 overflow-auto">
              {consoleOutput.length === 0 ? (
                <p className="text-gray-500 text-sm">No output yet</p>
              ) : (
                <div className="space-y-1">
                  {consoleOutput.map((log, index) => (
                    <div key={index} className="text-xs font-mono text-gray-300">
                      {log}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Settings */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="bg-gray-900 px-4 py-2 border-b border-gray-700 flex items-center gap-2">
              <SettingsIcon className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm font-semibold text-white">Quick Settings</h3>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Resolution</label>
                <select className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>1920x1080 (HD)</option>
                  <option>1280x720 (HD)</option>
                  <option>854x480 (SD)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">Text Speed</label>
                <select className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>Instant</option>
                  <option>Fast</option>
                  <option selected>Normal</option>
                  <option>Slow</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">Auto-Forward Time</label>
                <select className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>Disabled</option>
                  <option>5 seconds</option>
                  <option selected>10 seconds</option>
                  <option>15 seconds</option>
                </select>
              </div>
            </div>
          </div>

          {/* Scene Info */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="bg-gray-900 px-4 py-2 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-white">Scene Information</h3>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Current Scene:</span>
                <span className="text-sm text-white">{currentScene}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">FPS:</span>
                <span className="text-sm text-white">{isRunning ? '60' : '--'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Memory:</span>
                <span className="text-sm text-white">{isRunning ? '256 MB' : '--'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GamePreview
