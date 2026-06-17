'use client'

import { useState } from 'react'
import { Store, Search, Star, Download, TrendingUp, Award, Filter, Eye, ChevronRight, Bookmark, ArrowDownToLine, CheckCircle, X, ShieldAlert } from 'lucide-react'

interface StockPhoto {
  id: number
  title: string
  photographer: string
  price: number
  downloads: number
  rating: number
  image: string
  category: string
  liked?: boolean
}

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLicensePhotoId, setSelectedLicensePhotoId] = useState<number | null>(null)
  const [licenseType, setLicenseType] = useState<'personal' | 'commercial'>('personal')
  
  const [photos, setPhotos] = useState<StockPhoto[]>([
    { id: 1, title: 'Modern Skyscraper Reflection', photographer: 'Alex Chen', price: 15, downloads: 2847, rating: 4.9, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80', category: 'Architecture' },
    { id: 2, title: 'Wild Tiger in Jungle', photographer: 'Sarah Kim', price: 25, downloads: 1923, rating: 5.0, image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&auto=format&fit=crop&q=80', category: 'Wildlife' },
    { id: 3, title: 'Autumn Lake Reflection', photographer: 'Marco Silva', price: 12, downloads: 4102, rating: 4.8, image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&auto=format&fit=crop&q=80', category: 'Nature' },
    { id: 4, title: 'Corporate Meeting Collab', photographer: 'Yuki Tanaka', price: 18, downloads: 3567, rating: 4.7, image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=600&auto=format&fit=crop&q=80', category: 'Business' },
    { id: 5, title: 'Amalfi Coast Sunset', photographer: 'Emma Davis', price: 20, downloads: 2290, rating: 4.9, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80', category: 'Travel' },
    { id: 6, title: 'Fresh Sushi Platter', photographer: 'Liam Park', price: 10, downloads: 5103, rating: 4.6, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80', category: 'Food' },
  ])

  const categories = ['All', 'Nature', 'Architecture', 'Wildlife', 'Business', 'Travel', 'Food']
  
  const stats = [
    { label: 'Photos', value: '2.4M+', icon: <Eye size={20} /> },
    { label: 'Photographers', value: '48K', icon: <Award size={20} /> },
    { label: 'Downloads', value: '12M+', icon: <Download size={20} /> },
  ]

  const handleDownloadClick = (id: number) => {
    setSelectedLicensePhotoId(id)
  }

  const handleConfirmLicense = () => {
    if (selectedLicensePhotoId === null) return

    setPhotos(prev => prev.map(p => p.id === selectedLicensePhotoId ? { ...p, downloads: p.downloads + 1 } : p))
    
    // Simulate photo download
    const photo = photos.find(p => p.id === selectedLicensePhotoId)
    if (photo) {
      const link = document.createElement('a')
      link.href = photo.image
      link.download = `stock-photo-${photo.id}-${licenseType}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      alert(`License activated. Downloading ${photo.title} (${licenseType} license)...`)
    }
    setSelectedLicensePhotoId(null)
  }

  const filteredPhotos = photos.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const selectedPhoto = photos.find(p => p.id === selectedLicensePhotoId)

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#080B10] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-[#121824]/80 backdrop-blur-md shadow-sm p-4 sticky top-0 z-20 border-b border-gray-150 dark:border-gray-800">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF9500] to-[#FF5E00] flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Store className="text-white animate-pulse" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-[#000000] dark:text-[#FFFFFF]">PhotoMarket</h1>
                <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mt-1">Creator Marketplace</p>
              </div>
            </div>
            <button className="bg-[#FF9500] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#FF6B00] active:scale-95 transition-all shadow-md shadow-orange-500/10">
              Submit Assets
            </button>
          </div>
          <div className="relative flex items-center bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2 border border-transparent focus-within:border-orange-500/50 transition-all">
            <Search className="text-gray-400 mr-2" size={18} />
            <input 
              type="text" 
              placeholder="Search high-res stock photos..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-none" 
            />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'High-Res Assets', value: '2.4M+', icon: <Eye size={20} />, color: 'text-[#FF9500]', bg: 'bg-orange-50 dark:bg-orange-950/20' },
            { label: 'Pro Contributors', value: '48K', icon: <Award size={20} />, color: 'text-[#34C759]', bg: 'bg-green-50 dark:bg-green-950/20' },
            { label: 'Total Downloads', value: '12M+', icon: <Download size={20} />, color: 'text-[#007AFF]', bg: 'bg-blue-50 dark:bg-blue-950/20' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-4 text-center border border-gray-100 dark:border-gray-800/80">
              <div className={`flex justify-center mb-2 ${stat.color}`}>{stat.icon}</div>
              <div className={`text-xl font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Categories Carousel */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                selectedCategory === cat 
                  ? 'bg-[#FF9500] text-white shadow-md shadow-orange-500/20' 
                  : 'bg-white dark:bg-[#1C1C1E] text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Title */}
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">Trending Stock Photos</h3>
          <button className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Filter size={16} /> Filter</button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div 
              key={photo.id} 
              className="bg-white dark:bg-[#1C1C1E] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800/80 group flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="relative h-48 sm:h-56 bg-gray-100 dark:bg-gray-855 overflow-hidden">
                <img 
                  src={photo.image} 
                  alt={photo.title} 
                  className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg">
                  {photo.category}
                </span>
                <button className="absolute top-4 right-4 p-2 bg-white/95 dark:bg-black/60 backdrop-blur-md rounded-full shadow-md hover:scale-110 active:scale-95 transition-all">
                  <Bookmark size={16} className="text-gray-600 dark:text-gray-300" />
                </button>
              </div>

              {/* Info Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="font-extrabold text-[#000000] dark:text-[#FFFFFF] text-base leading-tight group-hover:text-[#FF9500] transition-colors duration-300">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">Uploaded by: {photo.photographer}</p>
                  
                  <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mt-3 pt-3 border-t border-gray-150 dark:border-gray-800/60">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span>{photo.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download size={12} />
                      <span>{photo.downloads.toLocaleString()} downloads</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-850">
                  <span className="text-2xl font-black text-[#000000] dark:text-[#FFFFFF]">${photo.price}</span>
                  <button 
                    onClick={() => handleDownloadClick(photo.id)}
                    className="bg-[#FF9500] hover:bg-[#FF6B00] text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-orange-500/10 active:scale-95 flex items-center gap-1.5"
                  >
                    <ArrowDownToLine size={14} /> License & Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Licensing Modal */}
      {selectedLicensePhotoId !== null && selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1C1C1E] border border-gray-100 dark:border-gray-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-4">
            <button 
              onClick={() => setSelectedLicensePhotoId(null)}
              className="absolute top-4 right-4 p-2 bg-gray-900 rounded-full text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-2 text-[#FF9500] border-b border-gray-150 dark:border-gray-800 pb-3">
              <ShieldAlert size={22} />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Choose Asset License</h3>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-850 p-4 rounded-2xl flex gap-3 items-center">
                <img src={selectedPhoto.image} alt={selectedPhoto.title} className="w-16 h-16 object-cover rounded-xl" />
                <div className="min-w-0 flex-1">
                  <h4 className="font-extrabold text-sm truncate">{selectedPhoto.title}</h4>
                  <p className="text-xs text-gray-500">by {selectedPhoto.photographer}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => setLicenseType('personal')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    licenseType === 'personal' 
                      ? 'border-[#FF9500] bg-[#FF9500]/10 text-white font-bold' 
                      : 'border-transparent bg-gray-50 dark:bg-gray-850 hover:bg-gray-800'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Personal License</span>
                    <span className="text-xs font-bold text-gray-500">${selectedPhoto.price}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-normal mt-1 block">For blogs, personal presentations, and non-commercial work.</span>
                </button>

                <button
                  onClick={() => setLicenseType('commercial')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    licenseType === 'commercial' 
                      ? 'border-[#FF9500] bg-[#FF9500]/10 text-white font-bold' 
                      : 'border-transparent bg-gray-50 dark:bg-gray-850 hover:bg-gray-800'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Commercial License</span>
                    <span className="text-xs font-bold text-gray-500">${selectedPhoto.price * 2}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-normal mt-1 block">For marketing, social media ads, websites, and business use.</span>
                </button>
              </div>
            </div>

            <button 
              onClick={handleConfirmLicense}
              className="w-full bg-[#FF9500] hover:bg-[#FF6B00] text-white font-bold py-3.5 rounded-2xl transition-all shadow-md active:scale-95"
            >
              Confirm & Download
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
