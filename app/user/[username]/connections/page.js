import { prisma } from "@/prisma/lib/prisma";
import { getServerSession } from "next-auth";

import ConnectionsTabs from "./ConnectionsTabs";
import { authOptions } from "@/src/lib/auth";
import { getWeeklyActiveUsers } from "@/src/lib/queries/getActiveUsers";
import { getViewerFollowingIds } from "@/src/lib/follow";

export default async function ConnectionsPage({ params }) {
    const foematedparam = await params
    const rawParam = Array.isArray(foematedparam.username)
        ? foematedparam.username[0]
        : foematedparam.username

    const decodedUsername = decodeURIComponent(rawParam)

    const username = decodedUsername.startsWith("@")
        ? decodedUsername.slice(1)
        : decodedUsername
    const session = await getServerSession(authOptions);
    const viewerId = session?.user?.id || null;

    const user = await prisma.user.findUnique({
        where: { username },
        select: { id: true, username: true },
    });

    if (!user) {
        return <div className="text-white p-6">User not found</div>;
    }

    const profileUserId = user.id;

    // Followers
    const followers = await prisma.follow.findMany({
        where: { followingId: profileUserId },
        include: {
            follower: {
                select: { id: true, name: true, username: true, image: true },
            },
        },
    });

    // Following
    const following = await prisma.follow.findMany({
        where: { followerId: profileUserId },
        include: {
            following: {
                select: { id: true, name: true, username: true, image: true },
            },
        },
    });
    let mutuals = [];

    if (viewerId && viewerId !== profileUserId) {

        // 1️⃣ Viewer following ids
        const viewerFollowingIds = await getViewerFollowingIds(viewerId);

        // 2️⃣ Profile user following
        const profileFollowing = await prisma.follow.findMany({
            where: { followerId: profileUserId },
            include: {
                following: {
                    select: { id: true, name: true, username: true, image: true },
                },
            },
        });

        // 3️⃣ Intersection
        mutuals = profileFollowing
            .filter(f => viewerFollowingIds.includes(f.following.id))
            .map(f => f.following);

    } else {
        mutuals = null;
    }
    const viewerFollowing = viewerId
        ? await prisma.follow.findMany({
            where: { followerId: viewerId },
            select: { followingId: true },
        })
        : [];

    const viewerFollowingIds = viewerFollowing.map(f => f.followingId);
    const activeUsers = await getWeeklyActiveUsers(10, viewerFollowingIds)
    return (
        <div className="max-w-3xl min-h-screen w-full mx-auto px-4 py-6">
            {/* <h1 className="text-xl font-bold text-white mb-4">
                Connections
            </h1> */}

            <ConnectionsTabs
                mutuals={mutuals}
                followers={followers.map(f => f.follower)}
                following={following.map(f => f.following)}
                viewerId={viewerId}
                viewerFollowingIds={viewerFollowingIds}
                activeUsers={activeUsers}
            />
        </div>
    );
}