import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/prisma/lib/prisma"
import GoogleProvider from "next-auth/providers/google"

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  adapter: PrismaAdapter(prisma),

  session: {
    strategy: "database",
  },



  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user }) {

      return true
    },

    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id
        session.user.username = user.username

        await prisma.user.update({
          where: { id: user.id },
          data: {
            lastActiveAt: new Date(),
          },
        })
      }

      return session
    }
  },

  events: {
    async createUser({ user }) {
      if (!user.email) return

      const baseUsername = user.email
        .split("@")[0]
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")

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
        where: { id: user.id },
        data: {
          username,
          lastActiveAt: new Date(),
        },
      })
    },
  },

  // pages: {
  //   signIn: "/login",
  // },
}
