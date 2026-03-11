import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Toaster } from "react-hot-toast"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "InfyBuild - Manufacturing on Demand | India's Custom Manufacturing Platform",
  description: "India's leading on-demand manufacturing platform. Get instant quotes for CNC machining, 3D printing, sheet metal, injection moulding and more. 2,000+ verified manufacturers across Telangana and India.",
  keywords: "manufacturing, CNC machining, 3D printing, sheet metal, injection moulding, India, Telangana, Hyderabad, custom parts, prototyping",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#1a1a2e', color: '#fff', borderRadius: '12px' },
            success: { iconTheme: { primary: '#16a34a', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
