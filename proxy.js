// middleware.ts
import { NextResponse } from "next/server"

export default function middleware(request) {
  const userAgent = request.headers.get("user-agent") || ""

  
  if (userAgent.includes("Instagram")) {
    return NextResponse.redirect(new URL("/open-in-browser", request.url))
  }

  return NextResponse.next()
}