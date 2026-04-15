import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"


export async function GET() {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 }
        )
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: {
            name: true,
            bio: true,
            image: true,
            username: true,
            // _count: {
            //     select: {
            //         followers: true,
            //         following: true,
            //     },
            // },      
        },

    })


    return NextResponse.json({
        name: user.name,
        bio: user.bio,
        image: user.image,  
        username: user.username,
        // followers: user._count.followers,
        // following: user._count.following,
    })
}
