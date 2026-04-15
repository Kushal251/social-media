import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req, context) {
    try {
        const { username } = await context.params
        const session = await getServerSession(authOptions)
        const currentUserId = session?.user?.id
        const user = await prisma.user.findUnique({
            where: { username },
            select: {
                id: true,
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
        if (!user) {
            return NextResponse.json({ error: "User_Not_Found" }, { status: 404 })
        }
        let isFollowing = false

        // agar logged-in hai + apni profile nahi dekh raha
        // if (currentUserId && currentUserId !== user.id) {
        //     const follow = await prisma.follow.findUnique({
        //         where: {
        //             followerId_followingId: {
        //                 followerId: currentUserId,
        //                 followingId: user.id,
        //             },
        //         },
        //     })

        //     isFollowing = !!follow
        // }

        return NextResponse.json({
            id: user.id,
            name: user.name,
            bio: user.bio,
            image: user.image,
            username: user.username,
            // followers: user._count.followers,
            // following: user._count.following,
            // isFollowing,
        })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })

    }
}