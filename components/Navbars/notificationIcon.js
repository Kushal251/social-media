"use client"
import NotificationPopup from "../NotificationPopup";
import { useModal } from "@/context/ModalContext"
import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import axios from "axios";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react"

export default function NotificationIcon() {
    const router = useRouter()
    const [showPopup, setShowPopup] = useState(false);
    const [unreadCounts, setUnreadCounts] = useState({
        FOLLOW: 0,
        LIKE_POST: 0,
        COMMENT: 0,
        LIKE_COMMENT: 0,
    });
    // if unreadCounts has any non-zero value, showPopup should be true
    useEffect(() => {
        const hasUnread = Object.values(unreadCounts).some(count => count > 0);
        setShowPopup(hasUnread);
    }, [unreadCounts]);
   const pathname = usePathname();
   const {data:session} = useSession();
   const isLoggedIn = !!session?.user?.id;
   
    useEffect(() => {
        if (!isLoggedIn) {
            setUnreadCounts({
                FOLLOW: 0,
                LIKE_POST: 0,
                COMMENT: 0,
                LIKE_COMMENT: 0,
            });
            return;
        }
        async function fetchUnreadCounts() {
            try {
                const res = await axios.get("/api/notifications/unread-count");
                if (res.status === 200) {
                    setUnreadCounts({
                        FOLLOW: res.data.counts.find(c => c.type === "FOLLOW")?._count.type || 0,
                        LIKE_POST: res.data.counts.find(c => c.type === "LIKE_POST")?._count.type || 0,
                        COMMENT: res.data.counts.find(c => c.type === "COMMENT")?._count.type || 0,
                        LIKE_COMMENT: res.data.counts.find(c => c.type === "LIKE_COMMENT")?._count.type || 0,
                    });
                }
            }
            catch (error) {
                console.error("Failed to fetch unread counts", error);
            }
        }
        fetchUnreadCounts();
    }, [isLoggedIn, pathname]);

    console.log(unreadCounts,showPopup);
    
    return (
        <button onClick={() => router.push("/notifications")} className=" relative p-2 text-zinc-400 hover:text-purple-400 transition">
            <Bell className="w-6 h-6" />
            {showPopup && (
                <NotificationPopup
                    unreadCounts={unreadCounts}
                    onClose={() => setShowPopup(false)}
                />
            )}
        </button>
    )
}
