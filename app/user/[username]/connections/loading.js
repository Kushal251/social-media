import UserCardSkeleton from "@/components/skeletons/UserCardSkeleton";

export default function Loading() {
  return (
    <div className="flex-1 max-w-3xl mx-auto p-4">

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <div className="h-9 w-24 bg-zinc-800 rounded-full animate-pulse" />
        <div className="h-9 w-24 bg-zinc-800 rounded-full animate-pulse" />
        <div className="h-9 w-24 bg-zinc-800 rounded-full animate-pulse" />
      </div>

      {/* Users */}
      <div className="space-y-3">
        <UserCardSkeleton />
        <UserCardSkeleton />
        <UserCardSkeleton />
        <UserCardSkeleton />
        <UserCardSkeleton />
      </div>
    </div>
  );
}