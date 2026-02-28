"use client";

import { useState } from "react";
import UserCard from "./UserCard";
import { notFound } from "next/navigation";
import { SuggestedProfilesSection } from "@/components/recommendation/SuggestedProfilesSection";

export default function ConnectionsTabs({
  mutuals: mutualsData,
  followers: followersData,  
  following: followingData,
  viewerId,
  viewerFollowingIds,
  activeUsers
}) {
  const [tab, setTab] = useState("mutuals");
  const [followers ,setFollowers] = useState(followersData)
  const [following ,setFollowing] = useState(followingData)
  const [mutuals ,setMutuals] = useState(mutualsData)
  const tabs = [
    ...(mutualsData ? [{ key: "mutuals", label: `Mutuals (${ mutuals && mutuals?.length})`, notFoundmsg: "No mutual connections found" }] : []),
    { key: "followers", label: `Followers`, notFoundmsg: "No followers found" },
    { key: "following", label: `Following`, notFoundmsg: "No following found" },
  ];

  const data =
    tab === "mutuals"
      ? mutuals 
      : tab === "followers"
        ? followers
        : following;
  //  if mutuals is null dont show the tab
    if(tab === "mutuals" && mutualsData === null){
       setTab("followers")
    }


  
  return (
    <div className="flex-1">
      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {tabs?.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t?.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition
              ${tab === t?.key
                ? "bg-purple-600 text-white"
                : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
          >
            {t?.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
         {console.log("tab:", tab, "data:", data, "viewerFollowingIds:", viewerFollowingIds , "activeUsers:", activeUsers)}
         
        {data?.length === 0 &&  tab ==="following" ? (
        
          
           <SuggestedProfilesSection users={activeUsers}/>


        ): data?.length === 0 && (
          <div className="text-white flex items-center justify-center rounded-2xl  bg-zinc-800 w-full h-50 p-6">
            {tabs.find(t => t.key === tab)?.notFoundmsg || "No connections found"}
          </div>
           
        )}


        {data?.map(user => {
          console.log("data:", data, "viewerFollowingIds:", viewerFollowingIds, viewerFollowingIds.includes(user.id)) 
          return (
            <UserCard
              key={user.id}
              user={user}
              viewerId={viewerId}
              tab={tab}
              isFollowing={viewerFollowingIds.includes(user.id)}
              setList={tab === "followers" ? setFollowers : tab === "following" ? setFollowing : null}
             
            />
          )
        }
        )}
      </div>
    </div>
  );
}