import getTotalLikes from "@/src/lib/queries/getTotlelikes";
import { authOptions } from "@/src/lib/auth";
import { getServerSession } from "next-auth";
import UserProfile from "./userProfile";

export default async function Page( { params }) {
   const foematedparam = await params
    const rawParam = Array.isArray(foematedparam.username)
        ? foematedparam.username[0]
        : foematedparam.username
       
        const decodedUsername = decodeURIComponent(rawParam)

    const username = decodedUsername.startsWith("@")
        ? decodedUsername.slice(1)
        : decodedUsername
         
  let totalLikes = await getTotalLikes(username);
  
  return (
    <UserProfile totalLikes={totalLikes} />
  );
}
    