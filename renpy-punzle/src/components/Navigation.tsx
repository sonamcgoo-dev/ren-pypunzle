import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  HomeIcon, 
  PlusIcon, 
  Wand2Icon, 
  FolderIcon, 
  CodeIcon, 
  PlayIcon, 
  SettingsIcon,
  KeyIcon,
  PuzzleIcon,
  BugIcon,
  LayersIcon
} from 'lucide-react'

const Navigation: React.FC = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: HomeIcon },
    { path: '/create-project', label: 'New Project', icon: PlusIcon },
    { path: '/build-game', label: 'Game Builder', icon: Wand2Icon },
    { path: '/assets', label: 'Assets', icon: FolderIcon },
    { path: '/script-editor', label: 'Script Editor', icon: CodeIcon },
    { path: '/preview', label: 'Preview', icon: PlayIcon },
    { path: '/debug', label: 'Debug', icon: BugIcon },
    { path: '/byok', label: 'BYOK', icon: KeyIcon },
    { path: '/extensions', label: 'Extensions', icon: PuzzleIcon },
    { path: '/workspace', label: 'Workspace', icon: LayersIcon },
    { path: '/settings', label: 'Settings', icon: SettingsIcon },
  ]

  return (
    <nav className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold text-purple-400">Ren\'Py AI Builder</h1>
        <p className="text-sm text-gray-400 mt-1">AI-Powered Game Creation</p>
      </div>
      
      <div className="flex-1 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-600 text-white border-r-4 border-purple-400'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
      
      <div className="p-4 border-t border-gray-700">
        <div className="text-xs text-gray-500 text-center">
          Version 0.1.0
        </div>
      </div>
    </nav>
  )
}

export default Navigation
