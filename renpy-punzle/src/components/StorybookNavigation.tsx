import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  BookOpenIcon, 
  FeatherIcon, 
  Wand2Icon, 
  FolderIcon, 
  ScrollIcon, 
  SparklesIcon, 
  GemIcon,
  PuzzleIcon,
  CrownIcon
} from 'lucide-react'

const StorybookNavigation: React.FC = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Atelier', icon: BookOpenIcon, description: 'Your creative workspace' },
    { path: '/create-project', label: 'New Tale', icon: FeatherIcon, description: 'Begin a new story' },
    { path: '/build-game', label: 'Weave Magic', icon: Wand2Icon, description: 'AI-powered creation' },
    { path: '/assets', label: 'Treasury', icon: FolderIcon, description: 'Manage your assets' },
    { path: '/script-editor', label: 'Scribe', icon: ScrollIcon, description: 'Edit your scripts' },
    { path: '/preview', label: 'Crystal Ball', icon: SparklesIcon, description: 'Preview your creation' },
    { path: '/debug', label: 'Divination', icon: PuzzleIcon, description: 'Debug and test' },
    { path: '/byok', label: 'Artifacts', icon: GemIcon, description: 'Custom AI tools' },
    { path: '/extensions', label: 'Enchantments', icon: PuzzleIcon, description: 'Extend your power' },
    { path: '/workspace', label: 'Sanctuary', icon: CrownIcon, description: 'Your workspace' },
    { path: '/settings', label: 'Crown', icon: CrownIcon, description: 'Configure your realm' },
  ]

  return (
    <nav className="w-80 bg-gradient-to-b from-parchment-900 via-parchment-800 to-parchment-900 border-r-2 border-gold-400 flex flex-col shadow-bookstorybook overflow-hidden">
      {/* Decorative Header */}
      <div className="p-6 border-b-2 border-gold-300 bg-gradient-to-r from-gold-600 to-gold-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-magical-dust opacity-30" />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-midnight-900 font-storybook tracking-wide animate-shimmer bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700 bg-clip-text text-transparent">
            Ren'PyPunzle
          </h1>
          <p className="text-sm text-midnight-800 font-fantasy mt-1 italic">
            ✨ Where Dreams Become Games ✨
          </p>
        </div>
        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold-500" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold-500" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold-500" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold-500" />
      </div>
      
      {/* Navigation Items */}
      <div className="flex-1 py-4 overflow-auto custom-scrollbar">
        <ul className="space-y-1 px-3">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <motion.li
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={item.path}
                  className={`group relative block px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-midnight-900 shadow-magical transform scale-105'
                      : 'text-midnight-200 hover:bg-parchment-700 hover:text-gold-300 hover:shadow-forest'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-all ${
                      isActive 
                        ? 'bg-midnight-900 text-gold-400' 
                        : 'bg-parchment-600 text-gold-600 group-hover:bg-gold-600 group-hover:text-white'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <span className={`font-semibold ${
                        isActive ? 'text-midnight-900' : 'font-fantasy'
                      }`}>
                        {item.label}
                      </span>
                      <p className={`text-xs mt-0.5 ${
                        isActive ? 'text-midnight-800' : 'text-midnight-400 group-hover:text-midnight-300'
                      }`}>
                        {item.description}
                      </p>
                    </div>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 bg-midnight-900 rounded-full"
                      />
                    )}
                  </div>
                  
                  {/* Magical sparkle effect on hover */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-200 to-transparent opacity-0 group-hover:opacity-20 transition-opacity rounded-lg" />
                  )}
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </div>
      
      {/* Decorative Footer */}
      <div className="p-4 border-t-2 border-gold-300 bg-gradient-to-r from-parchment-700 to-parchment-600 relative">
        <div className="flex items-center justify-center gap-2 text-midnight-300">
          <SparklesIcon className="w-4 h-4 text-gold-500 animate-sparkle" />
          <span className="text-xs font-fantasy">Version 0.1.0</span>
          <SparklesIcon className="w-4 h-4 text-gold-500 animate-sparkle" style={{ animationDelay: '0.5s' }} />
        </div>
        {/* Decorative pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-50" />
      </div>
    </nav>
  )
}

export default StorybookNavigation
