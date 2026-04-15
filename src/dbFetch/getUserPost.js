import { prisma } from "@/prisma/lib/prisma"
import { unstable_cache } from "next/cache"

export const getUserPosts = unstable_cache(
  async (username, viewerId, page) => {
    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true }
    })
    const posts = await prisma.post.findMany({
      where: { userId: user.id, userHide: false },
      take: 10,
      skip: page * 10,
      orderBy: { createdAt: "desc" },
      include: {
        reactions: viewerId
          ? { where: { userId: viewerId }, select: { type: true } }
          : false,
        _count: {
          select: { comments: true }
        },
        user: {
          select: {
            name: true,
            username: true,
            image: true
          }
        }
      }
    })

    const totalPosts = await prisma.post.count({
      where: { userId: user.id }
    })

    const totalanonymousPosts = await prisma.post.count({
      where: { userId: user.id, userHide: true }
    })

    const formatted = posts.map(post => {
      const userReaction =
        post.reactions && post.reactions[0]
          ? post.reactions[0].type
          : null

      return {
        ...post,
        userReaction,
        reactions: undefined
      }
    })

    return {
      posts: formatted,
      totalPosts,
      totalanonymousPosts
    }
  },
  (username, viewerId, page) => [
    `user-posts-${username}-${viewerId}-${page}`
  ],
  { revalidate: 60 }
)