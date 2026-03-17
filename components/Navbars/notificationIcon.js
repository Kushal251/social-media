"use client"
import NotificationPopup from "../NotificationPopup";
import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";

import axios from "axios";
import { useSession } from "next-auth/react"
import useSWR from "swr";
import { useEffect, useState } from "react";

export default function NotificationIcon() {

    const router = useRouter()
    const { data: session } = useSession()
    const isLoggedIn = !!session?.user?.id

    const fetcher = (url) => axios.get(url).then(res => res.data)

    const { data } = useSWR(
        isLoggedIn ? "/api/notifications/unread-count" : null,
        fetcher,
        {
            refreshInterval: 60000,
            dedupingInterval: 30000
        }
    )

    const unreadCounts = {
        FOLLOW: data?.counts?.find(c => c.type === "FOLLOW")?._count.type || 0,
        LIKE_POST: data?.counts?.find(c => c.type === "LIKE_POST")?._count.type || 0,
        COMMENT: data?.counts?.find(c => c.type === "COMMENT")?._count.type || 0,
        LIKE_COMMENT: data?.counts?.find(c => c.type === "LIKE_COMMENT")?._count.type || 0,
    }
    

    const [showPopup, setShowPopup] = useState(false);
    const totalUnread = Object.values(unreadCounts).reduce((a, b) => a + b, 0);

    useEffect(() => {
        if (totalUnread > 0) {
            setShowPopup(true);
        }

    }, [totalUnread]);

    return (
        <button
            onClick={() => router.push("/notifications")}
            className="relative p-2 text-zinc-400 hover:text-purple-400 transition"
        >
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