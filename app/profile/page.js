import { Award } from "lucide-react";
import ProfilePage from "./profilePage";
import getTotalLikes from "@/src/lib/queries/getTotlelikes";
import { authOptions } from "@/src/lib/auth";
import { getServerSession } from "next-auth";
export async function generateMetadata({  }) {
   const session = await getServerSession(authOptions);

  if(!session?.user?.username){
    return{
    title: "Login Now | Unseen",
    robots: {
    index: false,
    follow: false
    }
  
  }
  }
  return {
    title: `@${session.user.username} | Profile`,
    description:  `View your ${session.user.username}'s profile, posts, and activity on Unseen. Explore their contributions to the community and see their response.`,
  }
}

export default async function Page() {
  const session = await getServerSession(authOptions);
  let totalLikes = 0;
  if (session?.user?.username) {
    // if user is exist we calculet all like from posts and comments and show it in profile page
    totalLikes = await getTotalLikes(session?.user?.username);
  }
  return (
    <ProfilePage totalLikes={totalLikes} />
  );
}
    