

export default function Loading() {
  return (
    <div className="max-w-2xl flex flex-col min-h-screen mx-auto px-3 sm:py-6">

      {/* Clear button skeleton */}
      <div className="flex justify-end mb-4">
        <div className="h-8 w-24 bg-zinc-800 rounded-lg animate-pulse"></div>
      </div>

      {/* Notification list */}
      <div className="flex flex-col gap-2">
        <NotificationCardSkeleton />
        <NotificationCardSkeleton />
        <NotificationCardSkeleton />
        <NotificationCardSkeleton />
        <NotificationCardSkeleton />
      </div>

    </div>
  );
}
const  NotificationCardSkeleton = () => {
  return (
    <div className="flex items-center justify-between px-2 sm:px-4 py-4 bg-zinc-900/60 animate-pulse">
      
      <div className="flex items-center gap-3">

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-zinc-800"></div>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <div className="h-3 w-40 bg-zinc-800 rounded"></div>
          <div className="h-2 w-20 bg-zinc-800 rounded"></div>
        </div>

      </div>

      {/* Follow button skeleton */}
      <div className="h-7 w-16 bg-zinc-800 rounded-lg"></div>

    </div>
  );
}

