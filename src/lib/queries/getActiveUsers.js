import { getServerSession } from "next-auth"
import { authOptions } from "../auth"
import { prisma } from "@/prisma/lib/prisma"

export async function getWeeklyActiveUsers(limit = 10, excludeIds = []) {
  const session = await getServerSession(authOptions)
  const viewerId = session?.user?.id || null
 
  if (viewerId) {
    excludeIds.push(viewerId)
  }

  const users = await prisma.user.findMany({
    where: {
      id: {
        notIn: excludeIds,
      },
    },
    orderBy: [
      {
        lastActiveAt: "desc", // 🔥 most recently active first
      },
      {
        followers: {
          _count: "desc", // secondary sort
        },
      },
    ],
    take: limit,
  })
  
   console.log("active users:", users);
    
  

  return users
}