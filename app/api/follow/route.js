import { NextResponse } from "next/server";
import { prisma } from "@/prisma/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { username } = await req.json(); // jisko follow karna hai
  const currentUserId = session.user.id;

  if (username === session.user.username) {
    return NextResponse.json({ error: "Cannot follow yourself" }, { status: 400 });
  }
  const userId = await prisma.user.findUnique({
    where: { username },
    select: { id: true },
  }).then(user => user?.id);
  if (!userId) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const existing = await prisma.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId: currentUserId,
        followingId: userId,
      },
    },
  });

  if (existing) {
    await prisma.follow.delete({
      where: { id: existing.id },
    });
    return NextResponse.json({ followed: false });
  }

  await prisma.follow.create({
    data: {
      followerId: currentUserId,
      followingId: userId,
    },
  });
  await prisma.follow.create({
    data: {
      followerId: currentUserId,
      followingId: userId,
    },
  });

  // 🔔 Create notification only once
  const alreadyNotified = await prisma.notification.findFirst({
    where: {
      type: "FOLLOW",
      senderId: currentUserId,
      receiverId: userId
    }
  });

  if (!alreadyNotified) {
    await prisma.notification.create({
      data: {
        type: "FOLLOW",
        receiverId: userId,
        senderId: currentUserId
      }
    });
  }

  return NextResponse.json({ followed: true });
}