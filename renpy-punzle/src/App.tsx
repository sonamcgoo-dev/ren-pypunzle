import React, { useState, useEffect } from 'react'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import StorybookNavigation from './components/StorybookNavigation'
import CommandPalette from './components/CommandPalette'
import FantasyDashboard from './pages/FantasyDashboard'
import ProjectCreator from './pages/ProjectCreator'
import GameBuilder from './pages/GameBuilder'
import AssetManager from './pages/AssetManager'
import ScriptEditor from './pages/ScriptEditor'
import GamePreview from './pages/GamePreview'
import Settings from './pages/Settings'
import BYOKConfig from './pages/BYOKConfig'
import ExtensionManager from './pages/ExtensionManager'
import DebugView from './pages/DebugView'
import WorkspaceManager from './pages/WorkspaceManager'
import TemplateGallery from './pages/TemplateGallery'

function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
        e.preventDefault()
        setCommandPaletteOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <Router>
      <div className="flex h-screen bg-gradient-to-br from-parchment-50 to-gold-50">
        <StorybookNavigation />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<FantasyDashboard />} />
            <Route path="/create-project" element={<ProjectCreator />} />
            <Route path="/build-game" element={<GameBuilder />} />
            <Route path="/assets" element={<AssetManager />} />
            <Route path="/script-editor" element={<ScriptEditor />} />
            <Route path="/preview" element={<GamePreview />} />
            <Route path="/debug" element={<DebugView />} />
            <Route path="/byok" element={<BYOKConfig />} />
            <Route path="/extensions" element={<ExtensionManager />} />
            <Route path="/workspace" element={<WorkspaceManager />} />
            <Route path="/templates" element={<TemplateGallery />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
      />
    </Router>
  )
}

export default App
