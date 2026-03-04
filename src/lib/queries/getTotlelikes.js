import { prisma } from "@/prisma/lib/prisma";

export default async function getTotalLikes(username) {
  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user) {
    throw new Error("User not found");
  }
  const userId = user.id;
  const postLikes = await prisma.post.aggregate({
    where: { userId },
    _sum: {
      likes: true,
    },
  });
  
  const commentLikes = await prisma.comment.aggregate({
    where: { userId },
    _sum: {
      likeCount: true,
    },
  });

  return (postLikes._sum.likes || 0) + (commentLikes._sum.likeCount || 0);
}