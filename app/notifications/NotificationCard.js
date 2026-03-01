"use client";
import { formatDistanceToNow } from "date-fns";
import { useRouter } from "next/navigation";


function NotificationCard({ n }) {
  const timeAgo = formatDistanceToNow(new Date(n.createdAt), {
    addSuffix: true,
  });
  const router = useRouter();
  
  function renderText() {
    switch (n.type) {
      case "FOLLOW":
        return "started following you";

      case "LIKE_POST":
        return "liked your post";

      case "COMMENT":
        return "commented on your post";
       case "LIKE_COMMENT":
        return "liked your comment";
      default:
        return "";
    }
  }

  return (
    <div
      className={`
        flex items-center justify-between px-2 sm:px-4 py-4 ${!n.isRead ? "rounded-l-2xl" : ""}
        ${
          !n.isRead
            ? "bg-purple-600/10 border-l-4 border-purple-500"
            : "bg-zinc-900/60"
        }
        hover:bg-zinc-800
      `}
    >
      <div className="flex items-center gap-3">
        <img
         
          src={n.sender.image}
          alt={n.sender.username}
          className="w-10 h-10 rounded-full object-cover cursor-pointer"
          onClick={() => router.push(`/user/@${n.sender.username}`)}
        />
       
        <div onClick={ ()=> router.push(`${n.postId && `/post/${n.postId}`}`)} className="cursor-pointer">
          <p className="text-sm text-zinc-200">
            <span className="font-semibold text-white">
              {n.sender.name}
            </span>{" "}
            {renderText()}
          </p>

          <span className="text-xs text-zinc-500">
            {timeAgo}
          </span>
        </div>
      </div>

      {n.type === "FOLLOW" && (
        <button className="px-3 py-1 text-sm rounded-lg bg-purple-600 hover:bg-purple-500 transition text-white">
          Follow
        </button>
      )}
    </div>
  );
}
export default NotificationCard