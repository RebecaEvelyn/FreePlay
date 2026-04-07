import { useState, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Search, User, Flame, Tag, ChevronLeft, ChevronRight, Gamepad2 } from 'lucide-react'
import { GameCard } from './components/GameCard'
import { FilterBar } from './components/FilterBar'
import { Sidebar } from './components/Sidebar'
import { SkeletonRow } from './components/Skeleton'
import { EmptyState } from './components/EmptyState'
import type { Game } from './components/GameCard'
import type { Platform } from './components/FilterBar'

const API = 'http://localhost:5215'
const NAV_ITEMS = ['Início', 'Steam', 'Epic Games', 'Favoritos']

function Carousel({ games }: { games: Game[] }) {
  const ref = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    ref.current?.scrollBy({ left: dir === 'left' ? -700 : 700, behavior: 'smooth' })
  }

  return (
    <div className="relative group/car">
      {/* Seta esquerda */}
      <button
        onClick={() => scroll('left')}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#1c2333] border border-white/10 flex items-center justify-center shadow-xl opacity-0 group-hover/car:opacity-100 transition-all hover:bg-white/10 hover:scale-110"
      >
        <ChevronLeft size={16} />
      </button>

      {/* Scroll container */}
      <div
        ref={ref}
        className="flex gap-3 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {games.map(g => (
          <div key={g.id} className="flex-shrink-0 w-[175px]">
            <GameCard game={g} />
          </div>
        ))}
      </div>

      {/* Seta direita */}
      <button
        onClick={() => scroll('right')}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#1c2333] border border-white/10 flex items-center justify-center shadow-xl opacity-0 group-hover/car:opacity-100 transition-all hover:bg-white/10 hover:scale-110"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}

function Section({
  title, icon, badge, badgeColor, games, loading
}: {
  title: string
  icon: React.ReactNode
  badge: string
  badgeColor: string
  games: Game[]
  loading: boolean
}) {
  const [platform, setPlatform] = useState<Platform>('all')

  const filtered = games.filter(g => platform === 'all' || g.platform === platform)

  const counts = {
    all: games.length,
    steam: games.filter(g => g.platform === 'steam').length,
    epic: games.filter(g => g.platform === 'epic').length,
  }

  return (
    <section className="bg-[#0d1117] rounded-2xl border border-white/5 p-5 flex flex-col gap-5">

      {/* Header da secção */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          {icon}
          <h2 className="text-sm font-black uppercase tracking-widest text-white">{title}</h2>
          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${badgeColor}`}>
            {badge}
          </span>
        </div>
        <FilterBar value={platform} onChange={setPlatform} counts={counts} />
      </div>

      {/* Conteúdo */}
      {loading ? (
        <SkeletonRow />
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <Carousel games={filtered} />
      )}
    </section>
  )
}

export default function App() {
  const [activeNav, setActiveNav] = useState('Início')

  const { data: games = [], isLoading } = useQuery<Game[]>({
    queryKey: ['games'],
    queryFn: () => axios.get(`${API}/api/games`).then(r => r.data),
    refetchInterval: 1000 * 60 * 30, // refetch a cada 30 min
  })

  const freeGames = games.filter(g => g.isFree)
  const promoGames = games.filter(g => !g.isFree)

  return (
    <div className="min-h-screen bg-[#080b12] text-white" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#080b12]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 h-14 flex items-center justify-between gap-6">

          {/* Logo + Nav */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/40">
                <Gamepad2 size={16} className="text-white" />
              </div>
              <span className="text-base font-black tracking-tight">FreePlay</span>
            </div>

            <nav className="flex items-center">
              {NAV_ITEMS.map(item => (
                <button
                  key={item}
                  onClick={() => setActiveNav(item)}
                  className={[
                    'px-4 h-14 text-sm font-semibold border-b-2 transition-all duration-150',
                    activeNav === item
                      ? 'text-white border-blue-500'
                      : 'text-gray-500 border-transparent hover:text-gray-300 hover:border-white/20',
                  ].join(' ')}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          {/* Search + Avatar */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl px-3.5 py-2 cursor-pointer hover:bg-white/8 hover:border-white/15 transition-all w-48 group">
              <Search size={13} className="text-gray-500 group-hover:text-gray-300 transition-colors" />
              <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">Pesquisar jogos...</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg shadow-blue-600/30">
              <User size={14} className="text-white" />
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-[1400px] mx-auto px-6 py-6 flex gap-6">

        {/* Main */}
        <main className="flex-1 min-w-0 flex flex-col gap-4">
          <Section
            title="Jogos Grátis Semanais"
            icon={<Flame size={16} className="text-orange-400" />}
            badge={isLoading ? '...' : `${freeGames.length} GRÁTIS`}
            badgeColor="bg-green-500/10 border-green-500/30 text-green-400"
            games={freeGames}
            loading={isLoading}
          />
          <Section
            title="Promoções Semanais"
            icon={<Tag size={16} className="text-blue-400" />}
            badge={isLoading ? '...' : `${promoGames.length} EM DESCONTO`}
            badgeColor="bg-blue-500/10 border-blue-500/30 text-blue-400"
            games={promoGames}
            loading={isLoading}
          />
        </main>

        {/* Sidebar */}
        <Sidebar />
      </div>
    </div>
  )
}