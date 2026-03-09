import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sessionwrapper from "@/components/Sessionwrapper";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbars/Navbar";
import { ModalProvider } from "@/context/ModalContext";
import InstagramWarning from "@/components/InstagramWarning";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Unseen – Anonymous Social Media Platform",
  description:
    "A full-stack Next.js social platform featuring Google authentication, anonymous posts, user ratings, reputation tracking, and global feeds.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} bg-[#0c1014]  ${geistMono.variable} antialiased pt-16`}
        style={{backgroundColor:"#0B0B12"}}
      >
        <Sessionwrapper>
         
          <ModalProvider>
              <Navbar />
              <InstagramWarning />
                {children} 
              <Footer />
          </ModalProvider>

        </Sessionwrapper>
      </body>
    </html>
  );
}
