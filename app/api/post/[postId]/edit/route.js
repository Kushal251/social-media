import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function PUT(request, context) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    } 
    const user = await prisma.user.findUnique({
        where: { email: session.user.email }
    })  
    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 })
    }      
    const { postId } = await context.params
    const post = await prisma.post.findUnique({
        where: { id: postId }
    }) 
    if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }
    if (post.userId !== user.id) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    } 
      
    const { content, anonymous } = await request.json()
    // 🔥 Validation
    if (typeof content !== "string" || content.length < 5) {
      return new NextResponse(
        JSON.stringify({ error: "Content must be at least 5 characters long" }),
        { status: 400 }
      )
    }
    if (content.length > 280) {
      return new NextResponse(
        JSON.stringify({ error: "Content must be less than 280 characters" }),
        { status: 400 }
      ) 
    }
   const updatedPost = await prisma.post.update({
        where: { id: postId },
        data: {
            content,
            userHide: anonymous 
        }
    })
    return NextResponse.json(updatedPost)

}