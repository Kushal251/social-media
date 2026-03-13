import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { notFound } from "next/navigation"
import PostDetailCard from "../postDetailCard"
import CommentSection from "./CommentSection"
import ThreadView from "./threadView"
import { getServerSession } from "next-auth"

export default async function PostPage({ params, searchParams }) {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id || null
  const resolvedParams = await params
  const postId = resolvedParams.postId
    const resolvedSearchParams = await searchParams
  const threadId = resolvedSearchParams?.thread ?? null
  
  // 🔥 Run main queries in parallel
  const [post, comments] = await Promise.all([
    prisma.post.findUnique({
      where: { id: postId },
      select: {
        id: true,
        content: true,
        createdAt: true,
        likes: true,
        dislikes: true,
        userHide: true,
        anonName: true,
        anonUsername: true,
        anonImage: true,
        userId: true,
        user: {
          select: {
            name: true,
            username: true,
            image: true,
          },
        },
        _count: {
          select: { comments: true }
        },
        reactions: userId
          ? { where: { userId }, select: { type: true } }
          : false,
      },
    }),

    prisma.comment.findMany({
      where: {
        postId,
        parentId: null,
      },
      take: 20, // 🔥 LIMIT comments
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        content: true,
        createdAt: true,
        userId: true,
        likeCount: true,
        user: {
          select: {
            username: true,
            image: true,
          },
        },
        _count: {
          select: { replies: true }
        },
        reactions: userId
          ? { where: { userId }, select: {  like : true } }
          : false,

      },
    }),
  ])

  if (!post) return notFound()

  const isOwner = userId === post.userId

  const safePost = post.userHide
    ? {
      ...post,
      userId: undefined,
      isOwner,
      user: {
        name: post.anonName,
        username: post.anonUsername,
        image: post.anonImage,
      },
      userReaction: post.reactions?.[0]?.type || null,
      reactions: undefined,
      
    }
    : {
      ...post,
      isOwner,
      userReaction: post.reactions?.[0]?.type || null,
      reactions: undefined,
    }
  
  
  const formattedComments = comments.map(comment => ({
    ...comment,
    liked: comment.reactions?.[0]?.like || null,
    reactions: undefined,
  }))

  // 🔥 Thread logic lazy optimized
  // let formattedParentComment = null
  // let formattedReplies = []

  // if (threadId) {
  //   const [parentComment, replies] = await Promise.all([
  //     prisma.comment.findUnique({
  //       where: { id: threadId },
  //       select: {
  //         id: true,
  //         content: true,
  //         createdAt: true,
  //         userId: true,
  //         likeCount: true,
  //         user: {
  //           select: {
  //             username: true,
  //             image: true,
  //           },
  //         },
  //         _count: { select: { replies: true } },
  //         reactions: userId
  //           ? { where: { userId }, select: { like: true } }
  //           : false,
  //       },
  //     }),

  //     prisma.comment.findMany({
  //       where: { parentId: threadId },
  //       orderBy: { createdAt: "desc" },
  //       take: 20,
  //       select: {
  //         id: true,
  //         content: true,
  //         createdAt: true,
  //         userId: true,
  //         likeCount: true,
  //         user: {
  //           select: {
  //             username: true,
  //             image: true,
  //           },
  //         },
  //         _count: { select: { replies: true } },
  //         reactions: userId
  //           ? { where: { userId }, select: { like: true } }
  //           : false,
  //       },
  //     }),
  //   ])

  //   if (!parentComment) return notFound()

  //   formattedParentComment = {
  //     ...parentComment,
  //     liked: parentComment.reactions?.[0]?.like || null,
  //     reactions: undefined,
  //   }

  //   formattedReplies = replies.map(reply => ({
  //     ...reply,
  //     liked: reply.reactions?.[0]?.like || null,
  //     reactions: undefined,
  //   }))
  // }
  
  
  return (
    <div className="px-2 max-w-3xl mx-auto py-3 space-y-2">
      <Link href="/home" className="flex text-sm items-center text-gray-400">
        <ChevronLeft className="w-6 h-6" />
        Back to home
      </Link>

      <PostDetailCard post={safePost} />

      {threadId ? (
        <ThreadView
          // parentComment={formattedParentComment}
          // replies={formattedReplies}
          threadId={threadId}
          postId={post.id}
        />
      ) : (
        <CommentSection
          postId={post.id}
          initialComments={formattedComments}
        />
      )}
    </div>
  )
}