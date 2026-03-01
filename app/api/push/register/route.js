import { prisma } from "@/prisma/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

  const { token } = await req.json();

  await prisma.pushToken.upsert({
    where: { token },
    update: {},
    create: {
      token,
      userId: session.user.id,
    },
  });

  return NextResponse.json({ success: true });
}