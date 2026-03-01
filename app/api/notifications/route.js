// app/api/notifications/route.ts

import { prisma } from "@/prisma/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { cursor } = await req.json();

  const notifications = await prisma.notification.findMany({
    where: {
      receiverId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
    cursor: cursor ? { id: cursor } : undefined,
    skip: cursor ? 1 : 0,
    take: 20,
    include: {
      sender: {
        select: {
          username: true,
          image: true,
        },
      },
    },
  });

  return NextResponse.json(notifications);
}