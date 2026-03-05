

import { prisma } from "@/prisma/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";
import NotificationsPage from "./Notifications";
export const metadata = {
  title: "Notifications",
  robots: {
    index: false,
    follow: false
  }
}
export default async function Page() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) return (
    <div className="mt-5 min-h-screen sm:mt-10 text-center text-zinc-500">
      <div className="mx-auto w-16 h-16 rounded-full bg-purple-600/10 flex items-center justify-center mb-4">
        <span className="text-purple-400 text-xl">✓</span>
      </div>
      <p className="text-zinc-400 text-sm">
        login/signup to see your notifications
      </p>
    </div>
  );

  ;

  const notifications = await prisma.notification.findMany({
    where: {
      receiverId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 20,
    include: {
      sender: {
        select: {
          username: true,
          name: true,
          image: true,
        },
      },
    },
  });
  await prisma.notification.updateMany({
    where: {
      receiverId: session.user.id,
      isRead: false,
    },
    data: { isRead: true }
  });

  return (
    <NotificationsPage notifications={notifications} />
  );

}