import { prisma } from "@/prisma/lib/prisma";
import { firebaseAdmin } from "@/src/lib/firebase/admin";



export async function sendPushToUser(
    userId,
    payload
) {
    if (!userId) return;

    const tokens = await prisma.pushToken.findMany({
        where: { userId },
    });

    if (!tokens.length) return;

    for (const t of tokens) {
        try {
            await firebaseAdmin.messaging().send({
                token: t.token,
                notification: {
                    title: payload.title,
                    body: payload.body,
                },
                data: {
                    url: "/home" // 🔥 always home
                }, // optional deep-link data
            });
        } catch (error) {
            console.error("Push error:", error.code);

            // 🔥 Auto-clean invalid tokens
            if (
                error.code === "messaging/registration-token-not-registered" ||
                error.code === "messaging/invalid-registration-token"
            ) {
                await prisma.pushToken.delete({
                    where: { token: t.token },
                });
                console.log("Deleted invalid token:", t.token);
            }
        }
    }
}