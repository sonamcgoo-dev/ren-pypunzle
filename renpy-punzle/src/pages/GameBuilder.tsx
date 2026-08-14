import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useProjectStore } from '../store/projectStore'
import { Wand2Icon, UserIcon, ImageIcon, MusicIcon, FileTextIcon, PlayIcon } from 'lucide-react'

const GameBuilder: React.FC = () => {
  const { currentProject, addCharacter, addAsset } = useProjectStore()
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'story' | 'characters' | 'images' | 'audio'>('story')

  const handleGenerateScript = async () => {
    if (!currentProject || !prompt.trim()) return

    setIsGenerating(true)
    try {
      const result = await invoke('generate_script', { 
        prompt, 
        projectPath: currentProject.path 
      })
      setGeneratedContent({ script: result })
    } catch (err) {
      console.error('Generation failed:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateCharacter = async () => {
    if (!currentProject || !prompt.trim()) return

    setIsGenerating(true)
    try {
      const result = await invoke('generate_character', { 
        description: prompt, 
        projectPath: currentProject.path 
      })
      addCharacter(result as any)
      setGeneratedContent({ character: result })
    } catch (err) {
      console.error('Character generation failed:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateImage = async (imageType: string) => {
    if (!currentProject || !prompt.trim()) return

    setIsGenerating(true)
    try {
      const result = await invoke('generate_image', { 
        prompt, 
        imageType, 
        projectPath: currentProject.path 
      })
      addAsset(result as any)
      setGeneratedContent({ image: result })
    } catch (err) {
      console.error('Image generation failed:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateAudio = async (audioType: string) => {
    if (!currentProject || !prompt.trim()) return

    setIsGenerating(true)
    try {
      const result = await invoke('generate_audio', { 
        prompt, 
        audioType, 
        projectPath: currentProject.path 
      })
      addAsset(result as any)
      setGeneratedContent({ audio: result })
    } catch (err) {
      console.error('Audio generation failed:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  if (!currentProject) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <Wand2Icon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-2">No Project Selected</h2>
          <p className="text-gray-400">Please create or open a project first</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">AI Game Builder</h1>
        <p className="text-gray-400">Current project: {currentProject.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Describe Your Game</h2>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your visual novel story, characters, and setting. For example: 'A romance story set in a magical academy where the protagonist discovers they have special powers...'"
            className="w-full h-48 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />
          
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={handleGenerateScript}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              <FileTextIcon className="w-5 h-5" />
              Generate Story
            </button>
            <button
              onClick={handleGenerateCharacter}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              <UserIcon className="w-5 h-5" />
              Generate Character
            </button>
            <button
              onClick={() => handleGenerateImage('background')}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              <ImageIcon className="w-5 h-5" />
              Generate Background
            </button>
            <button
              onClick={() => handleGenerateAudio('music')}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              <MusicIcon className="w-5 h-5" />
              Generate Music
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Generated Content</h2>
          
          {isGenerating ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-400">AI is generating content...</p>
              </div>
            </div>
          ) : generatedContent ? (
            <div className="space-y-4">
              {generatedContent.script && (
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-purple-400 mb-2">Script Generated</h3>
                  <pre className="text-xs text-gray-300 whitespace-pre-wrap overflow-auto max-h-48">
                    {typeof generatedContent.script === 'string' 
                      ? generatedContent.script 
                      : JSON.stringify(generatedContent.script, null, 2)}
                  </pre>
                </div>
              )}
              
              {generatedContent.character && (
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-blue-400 mb-2">Character Generated</h3>
                  <div className="text-sm text-gray-300">
                    <p><strong>Name:</strong> {generatedContent.character.name}</p>
                    <p><strong>Description:</strong> {generatedContent.character.description}</p>
                    <p><strong>Personality:</strong> {generatedContent.character.personality}</p>
                  </div>
                </div>
              )}
              
              {generatedContent.image && (
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-green-400 mb-2">Image Generated</h3>
                  <p className="text-sm text-gray-300">
                    <strong>Path:</strong> {generatedContent.image.path}
                  </p>
                </div>
              )}
              
              {generatedContent.audio && (
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-red-400 mb-2">Audio Generated</h3>
                  <p className="text-sm text-gray-300">
                    <strong>Path:</strong> {generatedContent.audio.path}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <Wand2Icon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Generated content will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors">
          <FileTextIcon className="w-6 h-6 text-purple-400" />
          <div className="text-left">
            <h3 className="text-sm font-semibold text-white">Edit Script</h3>
            <p className="text-xs text-gray-400">Open script editor</p>
          </div>
        </button>
        
        <button className="flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors">
          <UserIcon className="w-6 h-6 text-blue-400" />
          <div className="text-left">
            <h3 className="text-sm font-semibold text-white">Manage Characters</h3>
            <p className="text-xs text-gray-400">View and edit characters</p>
          </div>
        </button>
        
        <button className="flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors">
          <PlayIcon className="w-6 h-6 text-green-400" />
          <div className="text-left">
            <h3 className="text-sm font-semibold text-white">Preview Game</h3>
            <p className="text-xs text-gray-400">Test your game</p>
          </div>
        </button>
      </div>
    </div>
  )
}

export default GameBuilder
