export default function Skeleton({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-lg bg-white/5 ${className}`} />
  )
}

export function CardSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <Skeleton className="h-10 w-10 rounded-xl" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  )
}

export function ChatSkeleton() {
  return (
    <div className="space-y-6 p-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className={`flex gap-3 items-start ${i % 2 === 0 ? '' : 'justify-end'}`}>
          {i % 2 === 0 && <Skeleton className="h-9 w-9 rounded-xl shrink-0" />}
          <div className={`space-y-2 ${i % 2 === 0 ? 'flex-1' : 'flex-1'}`}>
            <Skeleton className={`h-4 w-20 ${i % 2 === 0 ? '' : 'ml-auto'}`} />
            <Skeleton className={`h-24 w-full rounded-2xl ${i % 2 === 0 ? '' : 'ml-auto'}`} />
          </div>
          {i % 2 === 1 && <Skeleton className="h-9 w-9 rounded-xl shrink-0" />}
        </div>
      ))}
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-6 space-y-3">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-4">
          <Skeleton className="h-5 w-32" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-60" />
              </div>
            </div>
          ))}
        </div>
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <Skeleton className="h-5 w-32" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-3 items-center">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ResultsSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <div className="flex justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-6 w-48" />
        </div>
        <Skeleton className="h-7 w-28 rounded-full" />
      </div>
      <Skeleton className="h-2 w-full rounded-full" />
      {[...Array(4)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="flex gap-2 items-center">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      ))}
    </div>
  )
}
