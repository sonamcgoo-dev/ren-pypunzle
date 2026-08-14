import React from 'react'
import { Link } from 'react-router-dom'
import { 
  PlusIcon, 
  FolderIcon, 
  Wand2Icon, 
  PlayIcon,
  BookOpenIcon,
  CpuIcon
} from 'lucide-react'
import { useProjectStore } from '../store/projectStore'

const Dashboard: React.FC = () => {
  const { currentProject } = useProjectStore()

  const quickActions = [
    {
      title: 'Create New Project',
      description: 'Start a new visual novel project',
      icon: PlusIcon,
      link: '/create-project',
      color: 'bg-purple-600'
    },
    {
      title: 'Build Game with AI',
      description: 'Generate game content using AI',
      icon: Wand2Icon,
      link: '/build-game',
      color: 'bg-blue-600'
    },
    {
      title: 'Manage Assets',
      description: 'Organize images, audio, and more',
      icon: FolderIcon,
      link: '/assets',
      color: 'bg-green-600'
    },
    {
      title: 'Preview Game',
      description: 'Test your game in real-time',
      icon: PlayIcon,
      link: '/preview',
      color: 'bg-red-600'
    }
  ]

  const features = [
    {
      title: 'Natural Language Input',
      description: 'Describe your game in plain English and let AI do the rest',
      icon: BookOpenIcon
    },
    {
      title: 'Hybrid AI Processing',
      description: 'Use local models (Ollama) or cloud APIs (OpenAI, Anthropic)',
      icon: CpuIcon
    },
    {
      title: 'Complete Asset Generation',
      description: 'Generate characters, backgrounds, music, and sound effects',
      icon: Wand2Icon
    }
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome to Ren\'Py AI Builder</h1>
        <p className="text-gray-400">
          {currentProject 
            ? `Working on: ${currentProject.name}`
            : 'Create your first AI-powered visual novel game'
          }
        </p>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.title}
                to={action.link}
                className={`${action.color} p-6 rounded-lg hover:opacity-90 transition-opacity`}
              >
                <Icon className="w-8 h-8 text-white mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">{action.title}</h3>
                <p className="text-sm text-gray-200">{action.description}</p>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-semibold text-white mb-4">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <Icon className="w-8 h-8 text-purple-400 mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4">Getting Started</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-300">
          <li>Create a new project or open an existing one</li>
          <li>Describe your game idea using natural language</li>
          <li>Let AI generate characters, story, and assets</li>
          <li>Review and edit the generated content</li>
          <li>Preview your game and export when ready</li>
        </ol>
      </div>
    </div>
  )
}

export default Dashboard
