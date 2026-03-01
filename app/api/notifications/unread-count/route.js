import { prisma } from "@/prisma/lib/prisma";
import { authOptions } from "@/src/lib/auth";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const userId = session?.user?.id

    if (!userId) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const counts = await prisma.notification.groupBy({
        by: ["type"],
        where: {
            receiverId: session.user.id,
            isRead: false,
        },
        _count: {
            type: true,
        },
    });

    return NextResponse.json({ counts }, { status: 200 });
}