import { unstable_cache } from "next/cache";
import { prisma } from "@/prisma/lib/prisma";

export const getUserCached = (email) =>
    unstable_cache(
        async () => {
            const user = await prisma.user.findUnique({
                where: { email },
                select: {
                    name: true,
                    bio: true,
                    image: true,
                    username: true,
                    _count: {
                        select: {
                            followers: true,
                            following: true,
                        },
                    },
                },
            });

            return {
                ...user,
                followers: user?._count.followers,
                following: user?._count.following,
            };
        },
        ["user", email], // unique cache key
        { revalidate: 30 }
    )();