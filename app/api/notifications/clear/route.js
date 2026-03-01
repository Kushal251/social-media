import { prisma } from "@/prisma/lib/prisma";
import { authOptions } from "@/src/lib/auth";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req) {
    // Here you would typically clear the notifications for the user in your database
    const session = await getServerSession(authOptions)
    if (!session) {
        return new NextResponse("Unauthorized", { status: 401 });
    }
    const userId = await prisma.user.findUnique({
        where: {
            email: session.user.email,
        },
        select: {
            id: true,
        },
    }).then(user => user?.id);

    if (!userId) {
        return new NextResponse("Unauthorized", { status: 401 });
    }
     
    await prisma.notification.deleteMany({
        where: {
            receiverId: userId,
        }
    });
    return NextResponse.json("Notifications cleared", { status: 200 });
}