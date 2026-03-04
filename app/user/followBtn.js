"use client";

import { useModal } from "@/context/ModalContext";
import axios from "axios";
import { set } from "date-fns";
import { Flag, Star, Wind } from "lucide-react";
import { styleEffect } from "motion";
import { useSession } from "next-auth/react";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function FollowButton({
    username,
    isFollowing,
    following,
    setFollowing,
    setFollowCount,
    setList,
    style = false

}) {

    const [loading, setLoading] = useState(false);
    const { data: session } = useSession();
    const isLoggedIn = !!session?.user?.id;
    const { openLogin } = useModal();
    const router = useRouter();
    useEffect(() => {
        setFollowing(isFollowing);
    }, [isFollowing]);
    async function toggleFollow() {
        if (!isLoggedIn) {
            openLogin();
            return;
        }
        try {
            setLoading(true);
            const res = await axios.post("/api/follow", {
                username
            });
            const data = res.data;
            setFollowing(data.followed);
            // if setfollowcount is a function
            if (typeof setFollowCount === "function") {
                setFollowCount(prev => ({
                    ...prev,
                    followers: data.followed ? prev.followers + 1 : prev.followers - 1
                }));
            }
            // if (typeof setList === "function") {
            //     setList(prev => {
            //         return prev.filter(user => user.username !== username);
            //     });
            // }

        } catch (error) {
            console.error("Error toggling follow:", error);
        } finally {

            setLoading(false);
        }

    }

    return (

        <button
            type="button"
            onClick={() => {
                toggleFollow()
            }}
            disabled={loading}
            className={` w-full cursur-pointer text-sm font-bold transition-all active:scale-95 ${style ? following
                ? 'bg-[#1b1d2a]  text-zinc-400 border border-white/50 py-2 text-sm px-6 rounded-full'
                : 'bg-purple-600 text-white hover:scale-101 py-2 px-6 text-sm rounded-full'
              : "text-blue-700"}`}
        >   {loading ? 'Loading...' : style ? following ? 'Following' : 'Follow' : following ? 'Unfollow' : 'follow'}
        </button>


    );
}