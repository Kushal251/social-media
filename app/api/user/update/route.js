import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import cloudinary from "@/src/lib/cloudinary"

export async function PUT(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email || !session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { name, username, bio, image } = body
    if (!name.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      )
    }
    if (!username.trim()) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      )
    }
    if (bio.length > 150) {
      return NextResponse.json(
        { error: "Bio must be under 150 characters" },
        { status: 400 }
      )
    }
    const normalizedUsername = username.trim().toLowerCase();

    // 🔒 Block usernames starting with "unseen"
    if (normalizedUsername.startsWith("unseen")) {
      return NextResponse.json(
        { error: "Username not available" },
        { status: 400 }
      );
    }
    const RESERVED = [
      "admin",
      "support",
      "moderator",
      "root",
      "system",
      "official",
    ];

    if (RESERVED.includes(normalizedUsername)) {
      return NextResponse.json(
        { error: "Reserved for administrators." },
        { status: 400 }
      );
    }
    // 🔒 Username format validation
    const USERNAME_REGEX = /^(?![_.])(?!.*[_.]{2})[a-z0-9._]{5,20}(?<![_.])$/;

    if (!USERNAME_REGEX.test(normalizedUsername)) {
      return NextResponse.json(
        {
          error:
            "Username must be 5-20 characters, lowercase letters, numbers, '.' or '_'. No spaces or special characters.",
        },
        { status: 400 }
      );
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
    // username should be unique
    const usernameTaken = await prisma.user.findUnique({
      where: { username },
    })
    if (usernameTaken && usernameTaken.id !== session.user.id) {
      return NextResponse.json(
        { error: "Username already taken" },
        { status: 400 }
      )
    }

    const updatedUser = await prisma.user.update({
      where: {
        email: session.user.email,
      },
      data: {
        name,
        username,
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
