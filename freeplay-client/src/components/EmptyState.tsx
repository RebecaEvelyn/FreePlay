import { PackageOpen } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({
  title = 'Nenhum jogo encontrado',
  description = 'Não há jogos disponíveis para este filtro no momento.',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
        <PackageOpen size={24} className="text-gray-500" />
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-300">{title}</p>
        <p className="text-xs text-gray-600 mt-1 max-w-xs">{description}</p>
      </div>
    </div>
  )
}