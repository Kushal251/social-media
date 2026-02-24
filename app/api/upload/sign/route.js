import { authOptions } from "@/src/lib/auth"
import cloudinary from "@/src/lib/cloudinary"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function POST() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email || !session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const timestamp = Math.round(new Date().getTime() / 1000)

  const publicId = `unseen_avatars/${session.user.id}`

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      public_id: publicId,
      overwrite: true,
    },
    process.env.CLOUDINARY_API_SECRET
  )

  return NextResponse.json({
    timestamp,
    signature,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    publicId,
  })
}
