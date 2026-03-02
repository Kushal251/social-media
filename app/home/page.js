import React from 'react'
import SuggestedSection from './SuggestedSection'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/lib/auth'
import { getWeeklyActiveUsers } from '@/src/lib/queries/getActiveUsers'
import { getViewerFollowingIds } from '@/src/lib/follow'
import UserFeed from './userFeed'
async function Homepage() {
  const session = await getServerSession(authOptions)
  const viewerFollowingIds = session?.user?.id ? await getViewerFollowingIds(session.user.id) : []
  let excludeIds = []
  
  if (session?.user?.id) {
    excludeIds = [...viewerFollowingIds, session.user.id]
  } else {
    excludeIds = []
  }


  const activeUsers = await getWeeklyActiveUsers(10, excludeIds)
 
  return (
    <div className="min-h-screen   text-zinc-100 font-inter">

      <div className=" max-w-7xl mx-auto pt-0 px-4  gap-2 md:gap-8">
        {/* Center Feed */}
        <main className=" pb-24 md:pb-0">
          <div className=" max-w-4xl mx-auto flex items-center  mb-6">

            {/* <div className="flex ml-auto gap-2">
              <button className="px-2 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/5 text-xs font-bold text-zinc-400 hover:text-white transition-colors">Latest</button>
              <button className="px-2 sm:px-4  py-1 sm:py-1.5 rounded-full bg-purple-500/10 text-xs font-bold text-purple-400">Popular</button>
            </div> */}
          </div>


             <UserFeed />
           
            <SuggestedSection activeUsers={activeUsers} viewerFollowingIds={viewerFollowingIds} />
        
        </main>
      </div>
    </div>
  )
}

export default Homepage