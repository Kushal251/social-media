// app/post/[postId]/page.tsx

import { notFound } from "next/navigation"
import { prisma } from "@/prisma/lib/prisma"
import CommentSection from "./CommentSection"
import PostDetailCard from "../postDetailCard"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import ThreadView from "./threadView"
import { ChevronLeft } from "lucide-react"
import { redirect } from "next/navigation"
import Link from "next/link"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"
export default async function PostPage({ params, searchParams }) {
  const session = await getServerSession(authOptions)
  let userId = session?.user?.id || null

  const resolvedParams = await params
  const postId = resolvedParams.postId
  const resolvedSearchParams = await searchParams
  const threadId = resolvedSearchParams?.thread ?? null
  let formattedParentComment = null
  let formattedreplies = []
  let replies = []

  if (threadId) {
    const parentComment = await prisma.comment.findUnique({
      where: { id: threadId },
      include: {
        user: true,
        reactions: userId ? { where: { userId } } : false,
        _count: {
          select: { replies: true }
        }
      },

    })
    formattedParentComment = {
      ...parentComment,
      liked: parentComment?.reactions && parentComment?.reactions[0]?.like
    }
    if (!parentComment) return notFound()

    replies = await prisma.comment.findMany({
      where: { parentId: threadId },
      include: {
        user: true,
        reactions: userId ? { where: { userId } } : false,
        _count: {
          select: { replies: true }
        }
      },
      orderBy: { createdAt: "desc" }
    })
    formattedreplies = replies.map(reply => ({
      ...reply,
      liked: reply.reactions && reply.reactions[0]?.like
    }))




  }
    
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: {
      user: true,
      reactions: userId
        ? { where: { userId } }
        : false,
    }
  })
  if (!post) return notFound()
  

  let safePost = post;
 
  
   
  if (post?.userHide) {
    const anon = generateAnonymousIdentity(post.id);
     const isOwner = session?.user?.id === post?.userId;
    safePost = {
      ...post,
      userId: undefined,
      isOwner: isOwner,
      user: {
        id: `anon-${post.id}`,
        name: anon.name,
        username: anon.username,
        image: anon.image,
      }
    };
  }else {
    safePost = {
      ...post,
      isOwner: session?.user?.id === post.userId
    }
  } 





  if (!post) return notFound()

  const comments = await prisma.comment.findMany({
    where: {
      postId,
      parentId: null
    },
    include: {
      user: true,
      reactions: userId ? { where: { userId } } : false,
      _count: {
        select: { replies: true }
      }
    },
    orderBy: { createdAt: "desc" }
  })

  const formattedComments = comments.map(comment => ({
    ...comment,
    liked: comment.reactions && comment.reactions[0]?.like
  }))

  return (
    <div className="px-2  max-w-3xl mx-auto py-3 space-y-2">
      <Link
        href="/home"
        className="flex text-sm items-center text-gray-400 active:text-purple-400 active:scale-95 transition duration-75"
      >
        <ChevronLeft className="w-6 h-6" />
        Back to home
      </Link>

      <PostDetailCard post={safePost} comments={comments?.length} />
      {threadId ? (
        <ThreadView parentComment={formattedParentComment} replies={formattedreplies} />

      ) : (
        <CommentSection postId={post.id} initialComments={formattedComments} />
      )}

    </div>
  )
}

