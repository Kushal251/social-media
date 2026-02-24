import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import cloudinary from "@/src/lib/cloudinary"

export async function PUT(req) {
  try {
    const session = await getServerSession(authOptions)
     console.log("Session:", session);
     
    if (!session?.user?.email || !session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { name, bio, image } = body
    if(bio.length > 150) {
      return NextResponse.json(
        { error: "Bio must be under 150 characters" },
        { status: 400 }
      )
    }
    // 🔥 If user removed avatar → delete from Cloudinary
    const existingUser = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (image === null && existingUser?.image) {
      await cloudinary.uploader.destroy(
        `unseen_avatars/${session.user.id}`
      )
    }

    const updatedUser = await prisma.user.update({
      where: {
        email: session.user.email,
      },
      data: {
        name,
        bio,
        image,
      },
    })

    return NextResponse.json(updatedUser)

  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    )
  }
}
