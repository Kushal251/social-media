import getTotalLikes from "@/src/lib/queries/getTotlelikes";
import { authOptions } from "@/src/lib/auth";
import UserProfile from "./userProfile";
import { getUserPosts } from "@/src/dbFetch/getUserPost";
import { getServerSession } from "next-auth";
export async function generateMetadata({ params }) {
  const foematedparam = await params
  
 
  const rawParam = Array.isArray(foematedparam.username)
    ? foematedparam.username[0]
    : foematedparam.username

  const decodedUsername = decodeURIComponent(rawParam)

  const username = decodedUsername.startsWith("@")
    ? decodedUsername.slice(1)
    : decodedUsername
  
 
  return {
    title: `@${username} | Profile`,
    description: `View your ${username}'s profile, posts, and activity on Unseen. Explore their contributions to the community and see their response.`,
  }
}

export default async function Page({ params }) {
  const foematedparam = await params
  const rawParam = Array.isArray(foematedparam.username)
    ? foematedparam.username[0]
    : foematedparam.username
 const session = await getServerSession(authOptions);
  let viewerId = session?.user?.id || null;
  const decodedUsername = decodeURIComponent(rawParam)

  const username = decodedUsername.startsWith("@")
    ? decodedUsername.slice(1)
    : decodedUsername

 const [totalLikes, data] = await Promise.all([
  getTotalLikes(username),
  getUserPosts(username, viewerId, 0)
])
 

  return (
    <UserProfile totalLikes={totalLikes} initialData={data} />
  );
}
