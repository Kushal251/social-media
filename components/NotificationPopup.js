"use client";

import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, User, MessageCircleHeart } from "lucide-react";
import { useEffect } from "react";

export default function NotificationPopup({
  unreadCounts,
  onClose,
}) {
  const { FOLLOW, LIKE_POST, COMMENT, LIKE_COMMENT } = unreadCounts;
   console.log("wwe are here");
   
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // 3 sec baad gayab

    return () => clearTimeout(timer);
  }, [onClose]);
  const totalNotifications = FOLLOW + LIKE_POST + COMMENT + LIKE_COMMENT;
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="absolute right-0 top-12 z-50"
    >
      {/* Triangle */}
      <div className="absolute right-4 -top-2 w-0 h-0 
        border-l-[8px] border-l-transparent
        border-r-[8px] border-r-transparent
        border-b-[8px] border-b-red-500"
      />

      {/* Box */}
      <div className="bg-red-500 text-white rounded-xl px-3 py-2 flex items-center gap-4 shadow-xl">
        {totalNotifications ==0 && <span className="text-sm font-semibold">UnseenPost.me</span>}
        {LIKE_POST > 0 && (
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4 fill-white" />
            <span className="text-sm font-semibold">{LIKE_POST}</span>
          </div>
        )}

        {FOLLOW > 0 && (
          <div className="flex items-center gap-1">
            <User className="w-4 h-4 fill-white" />
            <span className="text-sm font-semibold">{FOLLOW}</span>
          </div>
        )}

        {COMMENT > 0 && (
          <div className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4 fill-white" />
            <span className="text-sm font-semibold">{COMMENT}</span>
          </div>
        )}

        {LIKE_COMMENT > 0 && (
          <div className="flex items-center gap-1">
            <MessageCircleHeart className="w-4 h-4 fill-white" />
            <span className="text-sm font-semibold">{LIKE_COMMENT}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}