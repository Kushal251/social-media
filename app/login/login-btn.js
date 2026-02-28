"use client"
import { useSession, signIn, signOut } from "next-auth/react"
import { motion } from "motion/react"
import { useRouter } from "next/navigation"
import { Home } from "lucide-react"

export default function LoginBtn() {
    const { data: session } = useSession()
    const router = useRouter()
    if (session) {
        return (
            <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300 }}
                onClick={() => router.push("/home")}
                className="w-full h-12 flex items-center justify-center gap-3 border rounded-md bg-[#fafafa] hover:bg-gray-100 shadow-sm hover:shadow-md transition"
            >
                <Home className="w-5 h-5" />
                <span className="font-medium text-gray-700">
                    Continue to Home
                </span>
            </motion.button>)
    }
    return (
        <>
            <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300 }}
                onClick={() => signIn("google", { callbackUrl: "/home" })}
                className="w-full h-12 flex items-center justify-center gap-3 border rounded-xl bg-[#fafafa] hover:bg-gray-100 shadow-sm hover:shadow-md transition"
            >
                <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    className="w-5"
                    alt="Google"
                />
                <span className="font-medium text-gray-700">
                    Continue with Google
                </span>
            </motion.button>

        </>
    )

}