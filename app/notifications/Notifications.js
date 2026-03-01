"use client";
import { useState } from "react";
import { LoadMoreButton } from "./LoadMoreButton";
import { NotificationList } from "./NotificationList";
import axios from "axios";

export default function NotificationsPage({ notifications }) {
    const [notificationsList, setNotificationsList] = useState(notifications);
    const [loading, setLoading] = useState(false);
    const handleClearNotifications = async () => {
       try {
            setLoading(true);   
            const res = await axios.post("/api/notifications/clear");
            if (res.status === 200) {
                setNotificationsList([]);
            }
       } catch (error) {
            console.error("Failed to clear notifications", error);
        
       } finally {
            setLoading(false);
       }
        
    }



    return (
        <div className="max-w-2xl min-h-screen mx-auto px-4 sm:py-8">
            <div className="flex items-start justify-between mb-6">
                <h1 className="text-2xl  font-semibold text-zinc-100 mb-6">
                    Notifications
                </h1>
             {/* clear all notifications button */}
                <button onClick={handleClearNotifications} disabled={loading} className={`px-3 py-1 text-sm rounded-lg bg-zinc-800 hover:bg-zinc-700 transition text-white ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    Clear all
                </button>
            </div>

            <NotificationList notifications={notificationsList} />
            {/* {notifications.length > 19 && <LoadMoreButton />} */}
        </div>
    )
}