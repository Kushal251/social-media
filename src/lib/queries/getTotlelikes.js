import { prisma } from "@/prisma/lib/prisma";

export default async function getTotalLikes(username) {
  if (!username) return 0;
 const user = await prisma.user.findUnique({
  where: { username },
  select: { id: true },
});

   if (!user) return 0;
  const userId = user.id;
  const [postLikes, commentLikes] = await Promise.all([
    prisma.post.aggregate({
      where: { userId },
      _sum: { likes: true },
    }),
    prisma.comment.aggregate({
      where: { userId },
      _sum: { likeCount: true },
    }),
  ]);

  return (postLikes._sum.likes || 0) + (commentLikes._sum.likeCount || 0);
}