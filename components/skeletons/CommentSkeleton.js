export default function CommentSkeleton({ reply = false }) {
  return (
    <div className={`animate-pulse flex gap-3 ${reply ? "ml-2" : ""}`}>
      
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-zinc-800" />

      <div className="flex-1 space-y-2">
        
        {/* username */}
        <div className="h-3 w-24 bg-zinc-800 rounded" />

        {/* content */}
        <div className="space-y-1">
          <div className="h-3 w-full bg-zinc-800 rounded" />
          <div className="h-3 w-4/5 bg-zinc-800 rounded" />
        </div>

        {/* actions */}
        <div className="flex gap-3 pt-1">
          <div className="h-3 w-10 bg-zinc-800 rounded" />
          <div className="h-3 w-10 bg-zinc-800 rounded" />
        </div>

      </div>
    </div>
  )
}