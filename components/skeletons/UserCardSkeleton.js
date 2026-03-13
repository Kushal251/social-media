export default function UserCardSkeleton() {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 animate-pulse">
      
      {/* Avatar */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-zinc-800" />

        {/* Name */}
        <div className="h-4 w-28 bg-zinc-800 rounded-md" />
      </div>

      {/* Follow Button */}
      <div className="h-8 w-20 bg-zinc-800 rounded-full" />
    </div>
  );
}