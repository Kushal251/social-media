
import SuggestedSection from './SuggestedSection'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/lib/auth'
import { getWeeklyActiveUsers } from '@/src/lib/queries/getActiveUsers'
import { getViewerFollowingIds } from '@/src/lib/follow'
import UserFeed from './userFeed'


async function Homepage() {
  const viewerFollowingIds = undefined;
  // const session = await getServerSession(authOptions)
  // const viewerFollowingIds = session?.user?.id ? await getViewerFollowingIds(session.user.id) : []
  let excludeIds = []
  
  // if (session?.user?.id) {
  //   excludeIds = [...viewerFollowingIds, session.user.id]
  // } else {
  //   excludeIds = []
  // }

 
  const activeUsers = await getWeeklyActiveUsers(10, excludeIds)
  // if navigate from other page scroll to top not use effect b



  
  return (
    <div className="min-h-screen   text-zinc-100 font-inter">

      <div className=" max-w-7xl mx-auto pt-0  sm:px-2  gap-0 md:gap-8">
        {/* Center Feed */}
        <main className=" pb-24 md:pb-0">
             {/* <UserFeed /> */}
            <SuggestedSection activeUsers={activeUsers} viewerFollowingIds={viewerFollowingIds} />
        </main>
      </div>

    </div>
  )
}

export default Homepage