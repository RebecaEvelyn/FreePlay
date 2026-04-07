export function GameCardSkeleton() {
  return (
    <div className="flex flex-col rounded-xl overflow-hidden bg-[#111827] border border-white/5 animate-pulse">
      <div className="bg-white/5" style={{ aspectRatio: '3/4' }} />
      <div className="p-3 flex flex-col gap-2">
        <div className="h-3 bg-white/5 rounded-full w-1/2" />
        <div className="h-4 bg-white/5 rounded-full w-full" />
        <div className="h-4 bg-white/5 rounded-full w-3/4" />
        <div className="h-8 bg-white/5 rounded-lg mt-1" />
      </div>
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex-shrink-0 w-[190px]">
          <GameCardSkeleton />
        </div>
      ))}
    </div>
  )
}