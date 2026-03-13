import { PostSkeleton } from "@/components/skeletons/PostSkeleton";
import { ProfileHeaderSkeleton } from "@/components/skeletons/ProfileHeaderSkeleton";


export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0B0B12] text-zinc-100 pb-6">
      <div className="max-w-[1440px] mx-auto flex justify-center">
        <div className="w-full max-w-[900px] md:px-4">

          {/* Profile Header */}
          <ProfileHeaderSkeleton />

          {/* Tabs Skeleton */}
          <div className="flex gap-6 px-2 mb-6 border-b border-white/5 pb-4">
            <div className="h-4 w-16 bg-zinc-800 rounded animate-pulse" />
          </div>

          {/* Feed Skeleton */}
          <div className="space-y-4">
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
          </div>

        </div>
      </div>
    </div>
  );
}