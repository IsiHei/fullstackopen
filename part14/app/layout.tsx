import type { Metadata } from "next"
import AuthSessionProvider from "./components/AuthSessionProvider"
import NavBar from "./components/NavBar"
import Notification from "./components/Notification"
import { NotificationProvider } from "./components/NotificationContext"
import "./globals.css"

export const metadata: Metadata = {
  title: "Blog app",
  description: "Full Stack Open part 14",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <NotificationProvider>
            <NavBar />
            <main className="mx-auto max-w-3xl p-6">
              <Notification />
              {children}
            </main>
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
