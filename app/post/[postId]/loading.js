import { PostSkeleton } from "@/components/skeletons/PostSkeleton";

export default function Loading() {
  return (
    <div className="px-2 max-w-3xl mx-auto py-3 space-y-4 animate-pulse">
      <PostSkeleton/>
      <PostSkeleton/>

      {/* Post skeleton */}
      <div className="bg-zinc-900 border border-white/10 rounded-xl p-4 space-y-3">
        <div className="h-4 w-32 bg-zinc-700 rounded"></div>
        <div className="h-3 w-full bg-zinc-800 rounded"></div>
        <div className="h-3 w-5/6 bg-zinc-800 rounded"></div>
      </div>

      {/* Comment skeletons */}
      {[1,2,3].map(i => (
        <div key={i} className="flex gap-3 items-start">
          <div className="w-8 h-8 rounded-full bg-zinc-700"></div>

          <div className="flex-1 space-y-2">
            <div className="h-3 w-28 bg-zinc-700 rounded"></div>
            <div className="h-3 w-full bg-zinc-800 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  )
}