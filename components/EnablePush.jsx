"use client";

import { useEffect } from "react";
import { getFirebaseMessaging } from "@/src/lib/firebase/client";
import { getToken } from "firebase/messaging";
import { useSession } from "next-auth/react";

export default function EnablePush() {
  const { data: session } = useSession();
  useEffect(() => {

    async function enable() {
      if ( !session) return;
         const messaging = await getFirebaseMessaging();
      if (!messaging) return;
      // 🔥 STEP 1: Register service worker manually
      await navigator.serviceWorker.register("/firebase-messaging-sw.js");
      // 🔥 STEP 2: Ask permission
      const permission = await Notification.requestPermission();
      if (permission !== "granted") return;
      // 🔥 STEP 3: Get FCM token
      const token = await getToken(messaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
      });

      if (token) {
        await fetch("/api/push/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        });
      }
    }

    enable();
  }, [session]);

  return null;
}