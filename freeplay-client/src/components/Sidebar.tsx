import { useState } from 'react'
import {
  Users, Globe, Puzzle, Skull, Compass, Sword,
  Car, Crosshair, Trophy, Flame, Star, TrendingUp
} from 'lucide-react'

const CATEGORIES = [
  { label: 'Co-Op', icon: Users, color: 'text-purple-400' },
  { label: 'Mundo Aberto', icon: Globe, color: 'text-green-400' },
  { label: 'Puzzles', icon: Puzzle, color: 'text-yellow-400' },
  { label: 'Sobrevivência', icon: Skull, color: 'text-red-400' },
  { label: 'Aventura', icon: Compass, color: 'text-cyan-400' },
  { label: 'RPG', icon: Sword, color: 'text-orange-400' },
  { label: 'Corrida', icon: Car, color: 'text-pink-400' },
  { label: 'FPS', icon: Crosshair, color: 'text-blue-400' },
]

const BEST = [
  { label: 'Melhores Co-Op', icon: Trophy },
  { label: 'Melhores Mundo Aberto', icon: Trophy },
  { label: 'Melhores RPG', icon: Trophy },
  { label: 'Melhores FPS', icon: Trophy },
]

const HIGHLIGHTS = [
  { label: 'Em alta agora', icon: TrendingUp, color: 'text-green-400' },
  { label: 'Mais populares', icon: Flame, color: 'text-orange-400' },
  { label: 'Melhor avaliados', icon: Star, color: 'text-yellow-400' },
]

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0d1117] rounded-xl border border-white/5 overflow-hidden">
      <div className="px-4 py-3 border-b border-white/5">
        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{title}</p>
      </div>
      <div className="p-2">
        {children}
      </div>
    </div>
  )
}

export function Sidebar() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <aside className="w-52 shrink-0 hidden lg:flex flex-col gap-3">

      <SidebarSection title="Categorias">
        {CATEGORIES.map(({ label, icon: Icon, color }) => (
          <button
            key={label}
            onClick={() => setActive(active === label ? null : label)}
            className={[
              'flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 text-left',
              active === label
                ? 'bg-blue-600/15 text-white border border-blue-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent',
            ].join(' ')}
          >
            <Icon
              size={13}
              className={active === label ? 'text-blue-400' : color}
            />
            {label}
          </button>
        ))}
      </SidebarSection>

      <SidebarSection title="Melhores Jogos">
        {BEST.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-150 text-left"
          >
            <Icon size={13} className="text-yellow-400 shrink-0" />
            {label}
          </button>
        ))}
      </SidebarSection>

      <SidebarSection title="Em Destaque">
        {HIGHLIGHTS.map(({ label, icon: Icon, color }) => (
          <button
            key={label}
            className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-150 text-left"
          >
            <Icon size={13} className={color} />
            {label}
          </button>
        ))}
      </SidebarSection>

    </aside>
  )
}