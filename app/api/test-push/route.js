import { prisma } from "@/prisma/lib/prisma";
import { firebaseAdmin } from "@/src/lib/firebase/admin";
import { NextResponse } from "next/server";

export async function GET() {


  const tokens = await prisma.pushToken.findMany();

  for (const t of tokens) {
    try {
    await firebaseAdmin.messaging().send({
      token: t.token,
      notification: {
        title: "Unseen Test 🔥",
        body: "Push notification working hai bhai 😎",
      },
    });

  } catch (error) {
  if (error.code === "messaging/registration-token-not-registered") {
    await prisma.pushToken.delete({
      where: { token: t.token }
    });
  }
}
  }

  return NextResponse.json({ success: true });
}