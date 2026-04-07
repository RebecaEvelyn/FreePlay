import { ExternalLink, Gamepad2 } from 'lucide-react'

export interface Game {
    id: number
    title: string
    platform: string
    imageUrl: string
    storeUrl: string
    originalPrice: number
    currentPrice: number
    discountPercent: number
    isFree: boolean
}

export function GameCard({ game }: { game: Game }) {
    return (
        <div className={[
            'group relative flex flex-col rounded-xl overflow-hidden',
            'bg-[#111827] border transition-all duration-300',
            'hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/70',
            game.isFree
                ? 'border-green-500/20 hover:border-green-400/50'
                : 'border-white/5 hover:border-blue-500/30',
        ].join(' ')}>

            {/* Imagem portrait */}
            <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <img
                    src={game.imageUrl}
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={e => {
                        e.currentTarget.src = `https://placehold.co/300x400/111827/333?text=${encodeURIComponent(game.title)}`
                    }}
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/50 to-transparent" />

                {/* Badge desconto */}
                <div className={[
                    'absolute top-2.5 left-2.5 text-[11px] font-black px-2.5 py-1 rounded-lg tracking-wider',
                    game.isFree
                        ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                        : 'bg-blue-600 text-white shadow-lg shadow-blue-600/30',
                ].join(' ')}>
                    {game.isFree ? 'GRÁTIS' : `-${game.discountPercent}%`}
                </div>

                {/* Badge plataforma */}
                <div className={[
                    'absolute top-2.5 right-2.5 flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg backdrop-blur-md border',
                    game.platform === 'steam'
                        ? 'bg-blue-950/80 text-blue-300 border-blue-500/30'
                        : 'bg-orange-950/80 text-orange-300 border-orange-500/30',
                ].join(' ')}>
                    <Gamepad2 size={9} />
                    {game.platform === 'steam' ? 'Steam' : 'Epic'}
                </div>

                {/* Título + preço sobre a imagem */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm font-bold text-white leading-snug line-clamp-2 drop-shadow-lg">
                        {game.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                        {game.originalPrice > 0 && (
                            <span className="text-[11px] text-gray-400 line-through">
                                €{game.originalPrice.toFixed(2)}
                            </span>
                        )}
                        <span className={`text-sm font-black ${game.isFree ? 'text-green-400' : 'text-white'}`}>
                            {game.isFree ? 'GRÁTIS' : `€${game.currentPrice.toFixed(2)}`}
                        </span>
                        {!game.isFree && (
                            <span className="text-[10px] font-bold bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded border border-green-500/20">
                                -{game.discountPercent}%
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Botão */}
            <div className="p-2.5">
                <a
                    href={game.storeUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={[
                        'flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-bold transition-all duration-200',
                        'opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0',
                        game.isFree
                            ? 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/20'
                            : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20',
                    ].join(' ')}
                >
                    Obter Jogo
                    <ExternalLink size={11} />
                </a>
            </div>
        </div>
    )
}