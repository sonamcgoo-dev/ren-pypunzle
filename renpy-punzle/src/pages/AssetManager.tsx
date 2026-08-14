import React, { useState, useEffect } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { useProjectStore } from '../store/projectStore'
import { 
  FolderIcon, 
  ImageIcon, 
  MusicIcon, 
  UploadIcon,
  TrashIcon,
  SearchIcon
} from 'lucide-react'

const AssetManager: React.FC = () => {
  const { currentProject, assets, addAsset, removeAsset } = useProjectStore()
  const [filter, setFilter] = useState<'all' | 'image' | 'audio'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const filteredAssets = assets.filter(asset => {
    const matchesFilter = filter === 'all' || asset.asset_type === filter
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleUploadAsset = async () => {
    if (!currentProject) return

    try {
      const { open } = await import('@tauri-apps/api/dialog')
      const selected = await open({ multiple: false })
      
      if (selected && typeof selected === 'string') {
        setIsUploading(true)
        // In a real implementation, you'd process the uploaded file
        // For now, this is a placeholder
        console.log('Uploading:', selected)
        setIsUploading(false)
      }
    } catch (err) {
      console.error('Upload failed:', err)
      setIsUploading(false)
    }
  }

  const handleDeleteAsset = async (assetId: string) => {
    if (!currentProject) return

    try {
      await invoke('delete_asset', { 
        projectPath: currentProject.path, 
        assetId 
      })
      removeAsset(assetId)
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  if (!currentProject) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <FolderIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-2">No Project Selected</h2>
          <p className="text-gray-400">Please create or open a project first</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Asset Manager</h1>
        <p className="text-gray-400">Manage your game assets - images, audio, and more</p>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="flex-1 min-w-64">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search assets..."
                className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('image')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'image'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Images
            </button>
            <button
              onClick={() => setFilter('audio')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'audio'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Audio
            </button>
          </div>

          {/* Upload */}
          <button
            onClick={handleUploadAsset}
            disabled={isUploading}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
          >
            <UploadIcon className="w-5 h-5" />
            {isUploading ? 'Uploading...' : 'Upload Asset'}
          </button>
        </div>
      </div>

      {/* Asset Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAssets.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            <FolderIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No assets found</p>
          </div>
        ) : (
          filteredAssets.map((asset) => (
            <div key={asset.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
              <div className="aspect-video bg-gray-700 rounded-lg mb-3 flex items-center justify-center">
                {asset.asset_type === 'image' ? (
                  <ImageIcon className="w-8 h-8 text-gray-500" />
                ) : (
                  <MusicIcon className="w-8 h-8 text-gray-500" />
                )}
              </div>
              
              <h3 className="text-sm font-semibold text-white mb-1 truncate">
                {asset.name}
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                {asset.asset_type}
              </p>
              
              <button
                onClick={() => handleDeleteAsset(asset.id)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Statistics */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <ImageIcon className="w-8 h-8 text-purple-400" />
            <div>
              <p className="text-2xl font-bold text-white">
                {assets.filter(a => a.asset_type === 'image').length}
              </p>
              <p className="text-sm text-gray-400">Images</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <MusicIcon className="w-8 h-8 text-blue-400" />
            <div>
              <p className="text-2xl font-bold text-white">
                {assets.filter(a => a.asset_type === 'audio').length}
              </p>
              <p className="text-sm text-gray-400">Audio Files</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-3">
            <FolderIcon className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-2xl font-bold text-white">{assets.length}</p>
              <p className="text-sm text-gray-400">Total Assets</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AssetManager
