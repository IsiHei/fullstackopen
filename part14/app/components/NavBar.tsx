"use client"

import Link from "next/link"
import { signOut, useSession } from "next-auth/react"

const linkStyle = "hover:underline"

const NavBar = () => {
  const { data: session, status } = useSession()

  return (
    <nav className="flex gap-4 bg-gray-800 p-4 text-white">
      <Link href="/" className={linkStyle}>home</Link>
      <Link href="/blogs" className={linkStyle}>blogs</Link>
      <Link href="/users" className={linkStyle}>users</Link>
      {session && (
        <>
          <Link href="/blogs/new" className={linkStyle}>new blog</Link>
          <Link href="/me" className={linkStyle}>me</Link>
          <button
            onClick={() => signOut({ redirectTo: "/" })}
            className="cursor-pointer hover:underline"
          >
            logout
          </button>
        </>
      )}
      {status === "unauthenticated" && (
        <>
          <Link href="/login" className={linkStyle}>login</Link>
          <Link href="/register" className={linkStyle}>register</Link>
        </>
      )}
    </nav>
  )
}

export default NavBar
