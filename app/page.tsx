import { Store, Search, Star, Download, TrendingUp, Award, Filter, Eye } from 'lucide-react'

export default function MarketplacePage() {
  const featuredPhotos = [
    { id: 1, title: 'Aerial City View', photographer: 'Alex Chen', price: 15, downloads: 2847, rating: 4.9, emoji: '🏙️', category: 'Architecture' },
    { id: 2, title: 'Wild Mountain Lion', photographer: 'Sarah Kim', price: 25, downloads: 1923, rating: 5.0, emoji: '🦁', category: 'Wildlife' },
    { id: 3, title: 'Autumn Reflections', photographer: 'Marco Silva', price: 12, downloads: 4102, rating: 4.8, emoji: '🍂', category: 'Nature' },
    { id: 4, title: 'Business Meeting', photographer: 'Yuki Tanaka', price: 18, downloads: 3567, rating: 4.7, emoji: '💼', category: 'Business' },
    { id: 5, title: 'Mediterranean Coast', photographer: 'Emma Davis', price: 20, downloads: 2290, rating: 4.9, emoji: '🌊', category: 'Travel' },
    { id: 6, title: 'Food Photography', photographer: 'Liam Park', price: 10, downloads: 5103, rating: 4.6, emoji: '🍽️', category: 'Food' },
  ]

  const categories = ['All', 'Nature', 'Architecture', 'Wildlife', 'Business', 'Travel', 'Food', 'Sports']
  const stats = [
    { label: 'Photos', value: '2.4M+', icon: <Eye size={20} /> },
    { label: 'Photographers', value: '48K', icon: <Award size={20} /> },
    { label: 'Downloads', value: '12M+', icon: <Download size={20} /> },
  ]

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000]">
      <header className="bg-white dark:bg-[#1C1C1E] shadow-sm p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FF9500] flex items-center justify-center">
                <Store className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">PhotoMarket</h1>
            </div>
            <button className="bg-[#FF9500] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#FF6B00] transition-colors">Sell Photos</button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder="Search millions of photos..." className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-[#000000] dark:text-[#FFFFFF] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF9500]" />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-4 text-center">
              <div className="flex justify-center text-[#FF9500] mb-2">{stat.icon}</div>
              <div className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">{stat.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat, i) => (
            <button key={cat} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-[#FF9500] text-white' : 'bg-white dark:bg-[#1C1C1E] text-gray-600 dark:text-gray-400 hover:text-[#FF9500]'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-[#000000] dark:text-[#FFFFFF]">Trending Photos</h3>
          <button className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-[#FF9500]"><Filter size={16} /> Filter</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featuredPhotos.map((photo) => (
            <div key={photo.id} className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all group">
              <div className="relative h-44 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-7xl">
                {photo.emoji}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button className="bg-white text-[#000000] px-4 py-2 rounded-xl text-sm font-medium">Preview</button>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#FF9500] font-medium mb-1">{photo.category}</p>
                <h4 className="font-semibold text-sm text-[#000000] dark:text-[#FFFFFF] mb-1">{photo.title}</h4>
                <p className="text-xs text-gray-500 mb-2">by {photo.photographer}</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs text-gray-500">{photo.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Download size={12} />
                    <span className="text-xs">{photo.downloads.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#000000] dark:text-[#FFFFFF]">${photo.price}</span>
                  <button className="bg-[#FF9500] text-white px-3 py-1.5 rounded-xl text-xs font-medium hover:bg-[#FF6B00] transition-colors">License</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <section className="bg-gradient-to-br from-[#FF9500] to-[#FF6B00] rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2"><TrendingUp size={20} /><span className="font-semibold">Become a Contributor</span></div>
          <p className="text-white/90 mb-4">Earn up to 70% commission on every sale. Join 48,000+ photographers already earning on PhotoMarket.</p>
          <button className="bg-white text-[#FF9500] font-bold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors">Start Selling</button>
        </section>
      </main>
    </div>
  )
}