"use client";


import NotificationCard from "./NotificationCard";




export function NotificationList({ notifications }) {
  if (!notifications || notifications.length === 0) {
    return (
      <div className="mt-10 text-center text-zinc-500">
        <div className="mx-auto w-16 h-16 rounded-full bg-purple-600/10 flex items-center justify-center mb-4">
          <span className="text-purple-400 text-xl">✓</span>
        </div>
        <p className="text-zinc-400 text-sm">
          You're all caught up
        </p>
      </div>
    );
  }
  // const { today, thisWeek, earlier } =
  //   groupNotifications(notifications);

  
  return (
    <div className="flex flex-col  gap-0 sm:gap-3">
      {notifications.map((n) => (
        <NotificationCard key={n.id} n={n} />
      ))}
    </div>
  );
}