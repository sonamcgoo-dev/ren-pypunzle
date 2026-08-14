import React, { useState, useEffect } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useProjectStore } from '../store/projectStore'
import { 
  BugIcon, 
  PlayIcon, 
  PauseIcon, 
  StepOverIcon, 
  StepIntoIcon, 
  StepOutIcon,
  SquareIcon,
  PlusIcon,
  TrashIcon,
  TerminalIcon,
  VariableIcon,
  LayersIcon
} from 'lucide-react'

interface Breakpoint {
  id: string
  file_path: string
  line: number
  enabled: boolean
  condition?: string
  hit_count: number
}

interface DebugVariable {
  name: string
  value: string
  type_name: string
  scope: 'Local' | 'Global' | 'Store'
}

const DebugView: React.FC = () => {
  const { currentProject } = useProjectStore()
  const [isDebugging, setIsDebugging] = useState(false)
  const [breakpoints, setBreakpoints] = useState<Breakpoint[]>([])
  const [variables, setVariables] = useState<Record<string, DebugVariable>>({})
  const [consoleOutput, setConsoleOutput] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState<number | null>(null)
  const [currentFile, setCurrentFile] = useState<string | null>(null)
  const [evalExpression, setEvalExpression] = useState('')
  const [evalResult, setEvalResult] = useState('')

  const startDebugging = async () => {
    if (!currentProject) return
    
    try {
      await invoke('start_debug_session', { projectPath: currentProject.path })
      setIsDebugging(true)
      addConsoleLog('Debug session started')
    } catch (error) {
      console.error('Failed to start debug session:', error)
    }
  }

  const stopDebugging = async () => {
    try {
      await invoke('stop_debug_session')
      setIsDebugging(false)
      setCurrentLine(null)
      setCurrentFile(null)
      addConsoleLog('Debug session stopped')
    } catch (error) {
      console.error('Failed to stop debug session:', error)
    }
  }

  const addBreakpoint = async (file: string, line: number) => {
    try {
      const id = await invoke('add_breakpoint', { 
        filePath: file, 
        line, 
        condition: null 
      })
      setBreakpoints(prev => [...prev, {
        id: id as string,
        file_path: file,
        line,
        enabled: true,
        hit_count: 0
      }])
      addConsoleLog(`Breakpoint added at ${file}:${line}`)
    } catch (error) {
      console.error('Failed to add breakpoint:', error)
    }
  }

  const removeBreakpoint = async (id: string) => {
    try {
      await invoke('remove_breakpoint', { breakpointId: id })
      setBreakpoints(prev => prev.filter(b => b.id !== id))
      addConsoleLog('Breakpoint removed')
    } catch (error) {
      console.error('Failed to remove breakpoint:', error)
    }
  }

  const toggleBreakpoint = async (id: string) => {
    try {
      const enabled = await invoke('toggle_breakpoint', { breakpointId: id })
      setBreakpoints(prev => prev.map(b => 
        b.id === id ? { ...b, enabled: enabled as boolean } : b
      ))
    } catch (error) {
      console.error('Failed to toggle breakpoint:', error)
    }
  }

  const stepOver = async () => {
    try {
      await invoke('debug_step_over')
      addConsoleLog('Step over')
    } catch (error) {
      console.error('Step over failed:', error)
    }
  }

  const stepInto = async () => {
    try {
      await invoke('debug_step_into')
      addConsoleLog('Step into')
    } catch (error) {
      console.error('Step into failed:', error)
    }
  }

  const stepOut = async () => {
    try {
      await invoke('debug_step_out')
      addConsoleLog('Step out')
    } catch (error) {
      console.error('Step out failed:', error)
    }
  }

  const continueExecution = async () => {
    try {
      await invoke('debug_continue')
      addConsoleLog('Continue')
    } catch (error) {
      console.error('Continue failed:', error)
    }
  }

  const pauseExecution = async () => {
    try {
      await invoke('debug_pause')
      addConsoleLog('Paused')
    } catch (error) {
      console.error('Pause failed:', error)
    }
  }

  const refreshVariables = async () => {
    try {
      const vars = await invoke('get_debug_variables')
      setVariables(vars as Record<string, DebugVariable>)
    } catch (error) {
      console.error('Failed to get variables:', error)
    }
  }

  const evaluateExpression = async () => {
    if (!evalExpression.trim()) return
    
    try {
      const result = await invoke('evaluate_debug_expression', { expression: evalExpression })
      setEvalResult(result as string)
      addConsoleLog(`Eval: ${evalExpression} = ${result}`)
    } catch (error) {
      console.error('Evaluation failed:', error)
      setEvalResult('Error: ' + error)
    }
  }

  const addConsoleLog = (message: string) => {
    setConsoleOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`])
  }

  useEffect(() => {
    if (isDebugging) {
      refreshVariables()
      const interval = setInterval(refreshVariables, 1000)
      return () => clearInterval(interval)
    }
  }, [isDebugging])

  if (!currentProject) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <BugIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-2">No Project Selected</h2>
          <p className="text-gray-400">Please create or open a project first</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Debug View</h1>
        <p className="text-gray-400">Debug your Ren'Py game with breakpoints and variable inspection</p>
      </div>

      {/* Debug Controls */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mb-6">
        <div className="flex items-center gap-3">
          {!isDebugging ? (
            <button
              onClick={startDebugging}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <PlayIcon className="w-5 h-5" />
              Start Debugging
            </button>
          ) : (
            <>
              <button
                onClick={continueExecution}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                <PlayIcon className="w-5 h-5" />
                Continue
              </button>
              
              <button
                onClick={pauseExecution}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
              >
                <PauseIcon className="w-5 h-5" />
                Pause
              </button>
              
              <button
                onClick={stepOver}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <StepOverIcon className="w-5 h-5" />
                Step Over
              </button>
              
              <button
                onClick={stepInto}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <StepIntoIcon className="w-5 h-5" />
                Step Into
              </button>
              
              <button
                onClick={stepOut}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <StepOutIcon className="w-5 h-5" />
                Step Out
              </button>
              
              <button
                onClick={stopDebugging}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                <SquareIcon className="w-5 h-5" />
                Stop
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Breakpoints */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <PlusIcon className="w-5 h-5" />
            Breakpoints
          </h2>
          
          <div className="space-y-2">
            {breakpoints.length === 0 ? (
              <p className="text-gray-500 text-sm">No breakpoints set</p>
            ) : (
              breakpoints.map((bp) => (
                <div key={bp.id} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${bp.enabled ? 'bg-red-500' : 'bg-gray-500'}`} />
                      <span className="text-white text-sm">{bp.file_path}</span>
                    </div>
                    <p className="text-gray-400 text-xs">Line {bp.line}</p>
                    {bp.condition && (
                      <p className="text-gray-500 text-xs">Condition: {bp.condition}</p>
                    )}
                  </div>
                  
                  <div className="flex gap-1">
                    <button
                      onClick={() => toggleBreakpoint(bp.id)}
                      className="p-1 bg-gray-600 hover:bg-gray-500 text-white rounded transition-colors"
                    >
                      {bp.enabled ? (
                        <PlayIcon className="w-3 h-3" />
                      ) : (
                        <PauseIcon className="w-3 h-3" />
                      )}
                    </button>
                    <button
                      onClick={() => removeBreakpoint(bp.id)}
                      className="p-1 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                    >
                      <TrashIcon className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {/* Quick Add Breakpoint */}
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              placeholder="file.rpy:line"
              className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
            <button
              onClick={() => {
                // This would parse the input and add breakpoint
                addConsoleLog('Use the script editor to add breakpoints by clicking on line numbers')
              }}
              className="px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm"
            >
              Add
            </button>
          </div>
        </div>

        {/* Variables */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <VariableIcon className="w-5 h-5" />
            Variables
          </h2>
          
          <div className="space-y-2">
            {Object.keys(variables).length === 0 ? (
              <p className="text-gray-500 text-sm">No variables available</p>
            ) : (
              Object.entries(variables).map(([name, variable]) => (
                <div key={name} className="p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium">{name}</span>
                    <span className="text-xs px-2 py-0.5 bg-gray-600 text-white rounded">
                      {variable.scope}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{variable.value}</p>
                  <p className="text-gray-500 text-xs">{variable.type_name}</p>
                </div>
              ))
            )}
          </div>
          
          {isDebugging && (
            <button
              onClick={refreshVariables}
              className="mt-4 w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
            >
              Refresh Variables
            </button>
          )}
        </div>

        {/* Expression Evaluator */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <TerminalIcon className="w-5 h-5" />
            Expression Evaluator
          </h2>
          
          <div className="space-y-3">
            <input
              type="text"
              value={evalExpression}
              onChange={(e) => setEvalExpression(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && evaluateExpression()}
              placeholder="Enter Python expression..."
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            
            <button
              onClick={evaluateExpression}
              disabled={!isDebugging}
              className="w-full px-3 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
            >
              Evaluate
            </button>
            
            {evalResult && (
              <div className="p-3 bg-gray-700 rounded-lg">
                <p className="text-gray-400 text-xs mb-1">Result:</p>
                <p className="text-white font-mono text-sm">{evalResult}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Console Output */}
      <div className="mt-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TerminalIcon className="w-5 h-5" />
          Console Output
        </h2>
        
        <div className="bg-gray-900 p-4 rounded-lg h-48 overflow-auto">
          {consoleOutput.length === 0 ? (
            <p className="text-gray-500 text-sm">No output yet</p>
          ) : (
            consoleOutput.map((log, index) => (
              <div key={index} className="text-xs font-mono text-gray-300 mb-1">
                {log}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Current Position */}
      {currentLine && currentFile && (
        <div className="mt-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <LayersIcon className="w-5 h-5" />
            Current Position
          </h2>
          
          <div className="p-4 bg-gray-700 rounded-lg">
            <p className="text-white"><span className="text-gray-400">File:</span> {currentFile}</p>
            <p className="text-white"><span className="text-gray-400">Line:</span> {currentLine}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default DebugView
