import { NextResponse } from "next/server"

export async function GET(req, context) {
    try {
        const { username } = await context.params
        const user = await prisma.user.findUnique({
            where: { username },
            select: {
                name: true,
                bio: true,
                image: true,
                username: true
            },
        })
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }
        return NextResponse.json(user)

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })

    }
}