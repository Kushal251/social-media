import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "../auth";
import { getServerSession } from "next-auth";

export async function getWeeklyActiveUsers(limit = 10, excludeIds = []) {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const session = await getServerSession(authOptions);
  const viewerId = session?.user?.id || null;
  if (viewerId) {
    excludeIds.push(viewerId)
  }
  
 
  const users = await prisma.user.findMany({
    where: {
      lastActiveAt: {
        gte: sevenDaysAgo,
      },
      id: {
        notIn: excludeIds,
      },
    },
    orderBy: { //   { reputation: "desc" },
      followers: {
        _count: "desc"
      }
    },
    take: limit,
  })
 
  return users
}