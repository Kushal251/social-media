"use client";
import Image from "next/image";
import Link from "next/link";
import { FollowButton } from "../../followBtn";
import { useState } from "react";

import { ReputationRing } from "@/app/profile/profleImage";
import { ReputationBadge } from "@/components/ReputationBadge";

export default function UserCard({ user, viewerId ,isFollowing ,setList}) {
    const isSelf = viewerId === user.id;
   const [following, setFollowing] = useState(isFollowing)
      const optimizedImage = user?.image?.replace(
    "/upload/",
    "/upload/w_300,h_300,c_fill,f_auto,q_auto/"
  )

    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <Link href={`/user/@${user.username}`} className="flex items-center gap-3">
            <ReputationBadge score={92} imagesrc={optimizedImage || null} size="sm" />
                
                <div>
                    <p className="text-white font-medium">
                        {user.name}
                    </p>
                </div>
            </Link>
            {isSelf && (
                <span className="text-sm text-zinc-500 italic">
                    <div className="w-max px-2 py-2 bg-blue-600 text-white rounded-full text-xs font-medium">
                        •
                    </div>
                </span>
            )}
            {!isSelf && (
                <div className="max-w-40 flex items-center justify-center ">
                    <FollowButton
                        username={user?.username}
                        isFollowing={following}
                        setFollowing={setFollowing}
                        following={following}
                        setList={setList}
                        style
                    />
                </div>

            )}
        </div>
    );
}