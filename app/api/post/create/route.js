import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"
import formatPostForClient from "@/src/utils/formatPostForClient."


export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { content, anonymous, showCollege, showBranch, showYear } = await req.json();

    if (!content || content.length < 6) {
      return NextResponse.json({ error: "Too short" }, { status: 400 });
    }

    if (content.length > 700) {
      return NextResponse.json({ error: "Max 700 characters" }, { status: 400 });
    }

    const postCount = await prisma.post.count({
      where: { userId: session.user.id },
    });

    if (postCount >= 50) {
      return NextResponse.json(
        {
          error: "LIMIT_REACHED",
          message:
            "You have reached the maximum number of posts allowed (50).",
        },
        { status: 403 }
      );
    }

    let anonData = {};

    if (anonymous) {
      const fakeUser = generateAnonymousIdentity();

      anonData = {
        anonName: fakeUser.name,
        anonUsername: fakeUser.username,
        anonImage: fakeUser.image,
      };
    }

    const post = await prisma.post.create({
      data: {
        content,
        userId: session.user.id,
        userHide: anonymous,
        showCollege,
        showBranch,
        showYear,
        ...anonData,
      },
      include: {
        user: {
          select: {
            name: true,
            username: true,
            image: true,
          },
        },
      },
    });

    const safePost = formatPostForClient(post, session?.user?.id)
    await prisma.user.update({
      where: { id: session.user.id },
      data: { lastActiveAt: new Date() },
    });

    return NextResponse.json(safePost);
  } catch (error) {
    console.error("POST CREATE ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
