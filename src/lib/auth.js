import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/prisma/lib/prisma"
import GitHubProvider from "next-auth/providers/github"

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  adapter: PrismaAdapter(prisma),

  session: {
    strategy: "database",
  },



  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user }) {
      if (!user.email) return true

      const existingUser = await prisma.user.findUnique({
        where: { email: user.email },
      })

      if (existingUser && !existingUser.username) {
        const baseUsername = user.email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "")

        let username = baseUsername
        let counter = 1

        while (
          await prisma.user.findUnique({
            where: { username },
          })
        ) {
          username = `${baseUsername}${counter}`
          counter++
        }

        await prisma.user.update({
          where: { email: user.email },
          data: { username },
        })
      }

      return true
    },

    // 🔥 ADD THIS PART
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id
        session.user.username = user.username
      }
      return session
    },
  },


  pages: {
    signIn: "/login",
  },
}
