import React, { useState } from 'react'
import { useTemplateStore } from '../store/templateStore'
import { 
  ScrollIcon, 
  SparklesIcon, 
  Wand2Icon, 
  BookOpenIcon,
  CrownIcon,
  PuzzleIcon,
  SearchIcon,
  FilterIcon,
  CopyIcon,
  TrashIcon
} from 'lucide-react'

const TemplateGallery: React.FC = () => {
  const { 
    templates, 
    customTemplates, 
    selectedTemplate, 
    selectTemplate, 
    addTemplate, 
    removeTemplate, 
    duplicateTemplate
  } = useTemplateStore()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const allTemplates = [...templates, ...customTemplates]
  
  const filteredTemplates = allTemplates.filter(template => {
    const matchesSearch = searchQuery === '' || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesGenre = selectedGenre === 'all' || template.genre === selectedGenre
    const matchesDifficulty = selectedDifficulty === 'all' || template.difficulty === selectedDifficulty
    
    return matchesSearch && matchesGenre && matchesDifficulty
  })

  const genres = ['all', ...Array.from(new Set(allTemplates.map(t => t.genre)))]
  const difficulties = ['all', 'beginner', 'intermediate', 'advanced']

  const genreColors: Record<string, string> = {
    'Fantasy': 'from-purple-100 to-purple-200 border-purple-300',
    'Romance': 'from-pink-100 to-pink-200 border-pink-300',
    'Mystery': 'from-gray-200 to-gray-300 border-gray-400',
    'Horror': 'from-red-100 to-red-200 border-red-300',
    'Sci-Fi': 'from-blue-100 to-blue-200 border-blue-300',
    'all': 'from-parchment-100 to-parchment-200 border-gold-300'
  }

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-parchment-50 via-gold-50 to-parchment-100 bg-scroll-texture">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold font-storybook text-midnight-900 mb-2 flex items-center gap-3">
            <ScrollIcon className="w-10 h-10 text-gold-500" />
            Story Templates
          </h1>
          <p className="text-lg text-midnight-700 font-fantasy">
            Choose from enchanted templates or create your own magical patterns
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border-2 border-gold-200 shadow-bookstorybook mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Search */}
            <div className="flex-1 min-w-64 relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-10 pr-4 py-2 bg-parchment-100 border-2 border-gold-300 rounded-lg text-midnight-900 placeholder-midnight-400 focus:outline-none focus:ring-2 focus:ring-gold-500 font-fantasy"
              />
            </div>

            {/* Genre Filter */}
            <div className="flex items-center gap-2">
              <FilterIcon className="w-5 h-5 text-gold-500" />
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="px-4 py-2 bg-parchment-100 border-2 border-gold-300 rounded-lg text-midnight-900 focus:outline-none focus:ring-2 focus:ring-gold-500 font-fantasy"
              >
                {genres.map(genre => (
                  <option key={genre} value={genre} className="capitalize">
                    {genre === 'all' ? 'All Genres' : genre}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-2 bg-parchment-100 border-2 border-gold-300 rounded-lg text-midnight-900 focus:outline-none focus:ring-2 focus:ring-gold-500 font-fantasy"
            >
              {difficulties.map(difficulty => (
                <option key={difficulty} value={difficulty} className="capitalize">
                  {difficulty === 'all' ? 'All Levels' : difficulty}
                </option>
              ))}
            </select>

            {/* View Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-gold-500 text-white' : 'bg-parchment-200 text-midnight-700'}`}
              >
                <PuzzleIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-gold-500 text-white' : 'bg-parchment-200 text-midnight-700'}`}
              >
                <BookOpenIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Create Button */}
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all shadow-magical"
            >
              <Wand2Icon className="w-5 h-5" />
              Create Template
            </button>
          </div>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border-2 border-gold-300 shadow-bookstorybook mb-8">
            <h3 className="text-xl font-bold font-storybook text-midnight-900 mb-4">Create New Template</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Template name..."
                className="px-4 py-2 bg-parchment-100 border-2 border-gold-300 rounded-lg text-midnight-900 placeholder-midnight-400 focus:outline-none focus:ring-2 focus:ring-gold-500 font-fantasy"
              />
              <select className="px-4 py-2 bg-parchment-100 border-2 border-gold-300 rounded-lg text-midnight-900 focus:outline-none focus:ring-2 focus:ring-gold-500 font-fantasy">
                <option value="">Select genre...</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Romance">Romance</option>
                <option value="Mystery">Mystery</option>
                <option value="Horror">Horror</option>
                <option value="Sci-Fi">Sci-Fi</option>
              </select>
              <textarea
                placeholder="Description..."
                className="md:col-span-2 px-4 py-2 bg-parchment-100 border-2 border-gold-300 rounded-lg text-midnight-900 placeholder-midnight-400 focus:outline-none focus:ring-2 focus:ring-gold-500 font-fantasy h-24"
              />
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all">
                Create Template
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 bg-parchment-200 text-midnight-700 rounded-lg hover:bg-parchment-300 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Templates Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template, index) => (
              <div
                key={template.id}
                className={`bg-gradient-to-br ${genreColors[template.genre] || genreColors.all} rounded-xl p-6 border-2 shadow-bookstorybook hover:shadow-magical transition-all duration-300 transform hover:scale-105 relative group`}
              >
                {/* Built-in badge */}
                {template.is_built_in && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-gold-500 text-white text-xs rounded-full font-fantasy">
                    Built-in
                  </div>
                )}

                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg">
                    <ScrollIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold font-storybook text-midnight-900">{template.name}</h3>
                    <p className="text-sm text-midnight-600">{template.genre}</p>
                  </div>
                </div>

                <p className="text-sm text-midnight-700 mb-4 line-clamp-2 font-fantasy">
                  {template.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {template.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-gold-200 text-gold-800 text-xs rounded-full font-fantasy">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4 text-xs text-midnight-600">
                  <div className="flex items-center gap-1">
                    <SparklesIcon className="w-3 h-3" />
                    {template.difficulty}
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpenIcon className="w-3 h-3" />
                    {template.estimated_length}
                  </div>
                  <div className="flex items-center gap-1">
                    <CrownIcon className="w-3 h-3" />
                    {template.character_count} chars
                  </div>
                  <div className="flex items-center gap-1">
                    <PuzzleIcon className="w-3 h-3" />
                    {template.structure.branching_points} branches
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => selectTemplate(template.id)}
                    className="flex-1 px-3 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-lg text-sm font-semibold hover:from-gold-600 hover:to-gold-700 transition-all"
                  >
                    Select
                  </button>
                  {!template.is_built_in && (
                    <>
                      <button
                        onClick={() => duplicateTemplate(template.id)}
                        className="p-2 bg-parchment-200 text-midnight-700 rounded-lg hover:bg-parchment-300 transition-all"
                      >
                        <CopyIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeTemplate(template.id)}
                        className="p-2 bg-red-200 text-red-700 rounded-lg hover:bg-red-300 transition-all"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Magical sparkle effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTemplates.map((template, index) => (
              <div
                key={template.id}
                className={`bg-gradient-to-r ${genreColors[template.genre] || genreColors.all} rounded-xl p-6 border-2 shadow-bookstorybook hover:shadow-magical transition-all duration-300`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg">
                        <ScrollIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold font-storybook text-midnight-900">{template.name}</h3>
                        <p className="text-sm text-midnight-600">{template.genre} • {template.difficulty}</p>
                      </div>
                      {template.is_built_in && (
                        <span className="px-2 py-1 bg-gold-500 text-white text-xs rounded-full font-fantasy">
                          Built-in
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-midnight-700 mb-3 font-fantasy">{template.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {template.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-gold-200 text-gold-800 text-xs rounded-full font-fantasy">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => selectTemplate(template.id)}
                      className="px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all"
                    >
                      Select
                    </button>
                    {!template.is_built_in && (
                      <>
                        <button
                          onClick={() => duplicateTemplate(template.id)}
                          className="p-2 bg-parchment-200 text-midnight-700 rounded-lg hover:bg-parchment-300 transition-all"
                        >
                          <CopyIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeTemplate(template.id)}
                          className="p-2 bg-red-200 text-red-700 rounded-lg hover:bg-red-300 transition-all"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <ScrollIcon className="w-16 h-16 text-gold-300 mx-auto mb-4" />
            <p className="text-xl text-midnight-600 font-fantasy">No templates found matching your search</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TemplateGallery
