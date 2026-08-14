import React, { useState, useEffect, useRef } from 'react'
import { 
  SearchIcon, 
  TerminalIcon, 
  ZapIcon, 
  FileTextIcon, 
  SettingsIcon, 
  CpuIcon,
  HomeIcon as HomeIconLucide,
  PlayIcon as PlayIconLucide,
  CheckIcon as CheckIconLucide,
  BookIcon as BookIconLucide,
  UserIcon as UserIconLucide,
  ImageIcon as ImageIconLucide,
  BugIcon as BugIconLucide,
  SkipForwardIcon as StepOverIconLucide
} from 'lucide-react'

interface Command {
  id: string
  name: string
  shortcut?: string
  icon: any
  category: 'navigation' | 'editing' | 'ai' | 'debug' | 'settings'
  action: () => void
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const commands: Command[] = [
    // Navigation
    { id: 'nav-dashboard', name: 'Go to Dashboard', shortcut: 'Ctrl+Shift+D', icon: HomeIconLucide, category: 'navigation', action: () => {} },
    { id: 'nav-builder', name: 'Go to Game Builder', shortcut: 'Ctrl+Shift+B', icon: ZapIcon, category: 'navigation', action: () => {} },
    { id: 'nav-editor', name: 'Go to Script Editor', shortcut: 'Ctrl+Shift+E', icon: FileTextIcon, category: 'navigation', action: () => {} },
    { id: 'nav-preview', name: 'Go to Preview', shortcut: 'Ctrl+Shift+P', icon: PlayIconLucide, category: 'navigation', action: () => {} },
    { id: 'nav-settings', name: 'Go to Settings', shortcut: 'Ctrl+,', icon: SettingsIcon, category: 'navigation', action: () => {} },
    
    // Editing
    { id: 'edit-format', name: 'Format Document', shortcut: 'Shift+Alt+F', icon: FileTextIcon, category: 'editing', action: () => {} },
    { id: 'edit-lint', name: 'Run Linter', shortcut: 'Ctrl+Shift+L', icon: CheckIconLucide, category: 'editing', action: () => {} },
    { id: 'edit-snippets', name: 'Show Snippets', shortcut: 'Ctrl+K', icon: BookIconLucide, category: 'editing', action: () => {} },
    { id: 'edit-macros', name: 'Show Macros', shortcut: 'Ctrl+M', icon: ZapIcon, category: 'editing', action: () => {} },
    
    // AI
    { id: 'ai-generate', name: 'Generate Content', shortcut: 'Ctrl+G', icon: CpuIcon, category: 'ai', action: () => {} },
    { id: 'ai-character', name: 'Generate Character', shortcut: 'Ctrl+Shift+C', icon: UserIconLucide, category: 'ai', action: () => {} },
    { id: 'ai-image', name: 'Generate Image', shortcut: 'Ctrl+Shift+I', icon: ImageIconLucide, category: 'ai', action: () => {} },
    
    // Debug
    { id: 'debug-start', name: 'Start Debugging', shortcut: 'F5', icon: BugIconLucide, category: 'debug', action: () => {} },
    { id: 'debug-step', name: 'Step Over', shortcut: 'F10', icon: StepOverIconLucide, category: 'debug', action: () => {} },
    { id: 'debug-continue', name: 'Continue', shortcut: 'F5', icon: PlayIconLucide, category: 'debug', action: () => {} },
    
    // Settings
    { id: 'settings-theme', name: 'Toggle Theme', shortcut: 'Ctrl+Shift+T', icon: SettingsIcon, category: 'settings', action: () => {} },
    { id: 'settings-keys', name: 'Keyboard Shortcuts', shortcut: 'Ctrl+K Ctrl+S', icon: TerminalIcon, category: 'settings', action: () => {} },
  ]

  const filteredCommands = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(query.toLowerCase())
  )

  const categories = ['navigation', 'editing', 'ai', 'debug', 'settings'] as const

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action()
          onClose()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredCommands, selectedIndex, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-24 z-50" onClick={onClose}>
      <div 
        ref={containerRef}
        className="w-full max-w-2xl bg-gray-800 rounded-lg shadow-2xl border border-gray-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-700">
          <SearchIcon className="w-5 h-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none"
          />
          <span className="text-xs text-gray-500">ESC</span>
        </div>

        {/* Command List */}
        <div className="max-h-96 overflow-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No commands found
            </div>
          ) : (
            categories.map(category => {
              const categoryCommands = filteredCommands.filter(cmd => cmd.category === category)
              if (categoryCommands.length === 0) return null

              return (
                <div key={category}>
                  <div className="px-4 py-2 bg-gray-900 text-xs font-semibold text-gray-400 uppercase">
                    {category}
                  </div>
                  {categoryCommands.map((cmd) => {
                    const Icon = cmd.icon
                    const globalIndex = filteredCommands.indexOf(cmd)
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => {
                          cmd.action()
                          onClose()
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                          globalIndex === selectedIndex
                            ? 'bg-purple-600 text-white'
                            : 'text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="flex-1">{cmd.name}</span>
                        {cmd.shortcut && (
                          <span className="text-xs text-gray-500">{cmd.shortcut}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-gray-700 flex items-center justify-between text-xs text-gray-500">
          <div className="flex gap-4">
            <span><kbd className="px-1.5 py-0.5 bg-gray-700 rounded">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 bg-gray-700 rounded">Enter</kbd> Select</span>
            <span><kbd className="px-1.5 py-0.5 bg-gray-700 rounded">Esc</kbd> Close</span>
          </div>
          <span>{filteredCommands.length} commands</span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette
