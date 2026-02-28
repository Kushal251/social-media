import { prisma } from "@/prisma/lib/prisma";

export async function getViewerFollowingIds(viewerId) {
  if (!viewerId) return [];

  const follows = await prisma.follow.findMany({
    where: { followerId: viewerId },
    select: { followingId: true },
  });

  return follows.map(f => f.followingId);
}