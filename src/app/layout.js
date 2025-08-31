import { Geist, Geist_Mono } from "next/font/google"
import { Poppins } from "next/font/google"
import "./globals.css"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

// Geist Sans
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

// Geist Mono
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// ✅ Add Poppins
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose the weights you need
})

export const metadata = {
  title: "Geekscms",
  description: "Sidebar toggle layout",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
      >
        {/* 👇 SidebarProvider manages open/close state */}
        <SidebarProvider defaultOpen={false}>
          <div className="flex">
            {/* Sidebar (hidden until toggled) */}
            <AppSidebar />

            {/* Main Page */}
            <main className="flex-1 p-6">
              {/* 👇 Toggle button */}
              <SidebarTrigger />

              <div className="mt-4 bg-white p-6 rounded-xl shadow-md">
                {children}
              </div>
            </main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
