import { Gamepad2 } from 'lucide-react'

export type Platform = 'all' | 'steam' | 'epic'

interface FilterBarProps {
  value: Platform
  onChange: (p: Platform) => void
  counts: { all: number; steam: number; epic: number }
}

const FILTERS: { key: Platform; label: string; color?: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'steam', label: 'Steam', color: 'text-blue-400' },
  { key: 'epic', label: 'Epic Games', color: 'text-orange-400' },
]

export function FilterBar({ value, onChange, counts }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2">
      {FILTERS.map(f => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          className={[
            'flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150',
            value === f.key
              ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20'
              : 'bg-transparent border-white/10 text-gray-400 hover:text-white hover:border-white/25',
          ].join(' ')}
        >
          {f.color && <Gamepad2 size={11} className={f.color} />}
          {f.label}
          <span className={[
            'text-[10px] font-bold px-1.5 py-0.5 rounded-full',
            value === f.key
              ? 'bg-white/20 text-white'
              : 'bg-white/5 text-gray-500',
          ].join(' ')}>
            {counts[f.key]}
          </span>
        </button>
      ))}
    </div>
  )
}