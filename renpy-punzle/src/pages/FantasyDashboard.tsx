import React from 'react'
import { Link } from 'react-router-dom'
import { useProjectStore } from '../store/projectStore'
import { useTemplateStore } from '../store/templateStore'
import { 
  Wand2Icon, 
  BookOpenIcon, 
  SparklesIcon, 
  FeatherIcon, 
  CrownIcon,
  ScrollIcon,
  FolderIcon,
  PuzzleIcon
} from 'lucide-react'

const FantasyDashboard: React.FC = () => {
  const { currentProject } = useProjectStore()
  const { templates, selectTemplate } = useTemplateStore()
  
  const featuredTemplates = templates.slice(0, 3)
  
  const quickActions = [
    {
      title: 'Weave New Tale',
      description: 'Begin a new story from imagination',
      icon: FeatherIcon,
      link: '/create-project',
      color: 'from-gold-500 to-gold-600',
      bgColor: 'bg-gradient-to-br from-parchment-100 to-parchment-200',
      borderColor: 'border-gold-400'
    },
    {
      title: 'Craft with Magic',
      description: 'Let AI conjure your story elements',
      icon: Wand2Icon,
      link: '/build-game',
      color: 'from-crystal-500 to-crystal-600',
      bgColor: 'bg-gradient-to-br from-midnight-800 to-midnight-900',
      borderColor: 'border-crystal-400'
    },
    {
      title: 'Gather Treasures',
      description: 'Organize your creative assets',
      icon: FolderIcon,
      link: '/assets',
      color: 'from-forest-500 to-forest-600',
      bgColor: 'bg-gradient-to-br from-forest-100 to-forest-200',
      borderColor: 'border-forest-400'
    },
    {
      title: 'Gaze into Crystal',
      description: 'Preview your creation in action',
      icon: SparklesIcon,
      link: '/preview',
      color: 'from-ruby-500 to-ruby-600',
      bgColor: 'bg-gradient-to-br from-ruby-100 to-ruby-200',
      borderColor: 'border-ruby-400'
    }
  ]

  const magicFeatures = [
    {
      title: 'Arcane Prompts',
      description: 'Describe your vision in plain English and watch magic unfold',
      icon: BookOpenIcon
    },
    {
      title: 'Dual Nature AI',
      description: 'Harness local mystics or call upon cloud wizards',
      icon: PuzzleIcon
    },
    {
      title: 'Complete Conjuration',
      description: 'Generate heroes, realms, melodies, and artifacts',
      icon: CrownIcon
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-parchment-50 via-gold-50 to-parchment-100 bg-scroll-texture">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-600/20 via-crystal-500/10 to-forest-500/20" />
        <div className="absolute inset-0 bg-magical-dust opacity-50" />
        
        <div className="relative z-10 p-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 mx-auto mb-4 animate-spin">
                <SparklesIcon className="w-16 h-16 text-gold-500" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold font-storybook text-midnight-900 mb-4 animate-shimmer bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700 bg-clip-text text-transparent">
              Welcome to Ren'PyPunzle
            </h1>
            
            <p className="text-xl font-fantasy text-midnight-700 mb-2">
              ✨ Your Atelier for AI-Enchanted Game Creation ✨
            </p>
            
            <p className="text-lg text-midnight-600">
              {currentProject 
                ? `Currently weaving: ${currentProject.name}`
                : 'Ready to begin your creative journey?'
              }
            </p>
          </div>

          {/* Featured Templates */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold font-storybook text-midnight-900 mb-6 text-center">
              📜 Featured Story Templates
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredTemplates.map((template, _index) => (
                <div
                  key={template.id}
                  className={`bg-gradient-to-br ${template.genre === 'Fantasy' ? 'from-purple-100 to-purple-200' : 
                    template.genre === 'Romance' ? 'from-pink-100 to-pink-200' :
                    template.genre === 'Mystery' ? 'from-gray-200 to-gray-300' :
                    template.genre === 'Horror' ? 'from-red-100 to-red-200' :
                    'from-blue-100 to-blue-200'} 
                  } rounded-xl p-6 border-2 border-gold-300 shadow-bookstorybook hover:shadow-magical transition-all duration-300 cursor-pointer`}
                  onClick={() => selectTemplate(template.id)}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-gold-500 rounded-lg">
                      <ScrollIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold font-storybook text-midnight-900">{template.name}</h3>
                      <p className="text-sm text-midnight-600">{template.genre}</p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-midnight-700 mb-4 line-clamp-2">
                    {template.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {template.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-gold-200 text-gold-800 text-xs rounded-full font-fantasy">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-midnight-600">
                    <span className="flex items-center gap-1">
                      <SparklesIcon className="w-3 h-3" />
                      {template.difficulty}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpenIcon className="w-3 h-3" />
                      {template.estimated_length}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold font-storybook text-midnight-900 mb-6 text-center">
              ⚡ Quick Incantations
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickActions.map((action, _index) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.title}
                    to={action.link}
                    className={`block ${action.bgColor} rounded-xl p-6 border-2 ${action.borderColor} shadow-bookstorybook hover:shadow-magical transition-all duration-300 transform hover:scale-105 group`}
                  >
                    <div className={`flex items-center gap-3 mb-3 p-3 bg-gradient-to-r ${action.color} rounded-lg text-white`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold font-storybook text-midnight-900 mb-2">{action.title}</h3>
                    <p className="text-sm text-midnight-700">{action.description}</p>
                    
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Magic Features */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold font-storybook text-midnight-900 mb-6 text-center">
              🌟 Ancient Arts & Modern Magic
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {magicFeatures.map((feature, _index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.title}
                    className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border-2 border-gold-200 shadow-bookstorybook hover:shadow-ethereal transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-bold font-storybook text-midnight-900">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-midnight-700">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Getting Started Guide */}
          <div className="bg-gradient-to-br from-parchment-200 to-gold-100 p-8 rounded-xl border-2 border-gold-300 shadow-bookstorybook">
            <h2 className="text-2xl font-bold font-storybook text-midnight-900 mb-6 text-center">
              🏰 Begin Your Journey
            </h2>
            
            <div className="max-w-2xl mx-auto">
              <ol className="space-y-4">
                {[
                  'Choose a story template or craft your own original tale',
                  'Describe your vision to the AI wizards through natural language',
                  'Watch as characters, realms, and melodies materialize',
                  'Refine the AI\'s creations with your artistic touch',
                  'Preview your tale in the crystal ball before final release'
                ].map((step, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-4 p-3 bg-white/60 rounded-lg border border-gold-200"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center text-white font-bold font-storybook">
                      {index + 1}
                    </div>
                    <p className="text-midnight-800 font-fantasy">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FantasyDashboard
