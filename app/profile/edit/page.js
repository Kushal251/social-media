import { getServerSession } from "next-auth";
import EditProfileModal from "./editProfile";
import { authOptions } from "@/src/lib/auth";
import { prisma } from "@/prisma/lib/prisma";

export default async function ProfileEditPage() {

    const session = await getServerSession(authOptions);

    if (!session) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-gray-500">You need to be logged in to edit your profile.</p>
            </div>
        );
    } 
    // find user data from database and pass it to edit profile page
    const user = await prisma.user.findUnique({
        where: {
            id: session.user.id,    
        },
        select: {
            name: true,
            email: true,
            image: true,
            username: true,
            bio: true,
            college: true,
            branch: true,
            year: true,
        }
    });
    if (!user) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-gray-500">User not found.</p>
            </div>
        );
    }
    return (
        <>
          <EditProfileModal user={user}  />
        </>
      
    );
}