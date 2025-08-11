import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
})

export const metadata: Metadata = {
  title: "Layovr - Connect During Layovers",
  description: "Connect with travelers during your layover",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <ThemeProvider defaultTheme="system" storageKey="layovr-theme">
          <div className="flex items-center justify-center min-h-screen bg-black">
            <div className="w-full max-w-[393px] h-[852px] bg-white dark:bg-gray-900 rounded-lg overflow-hidden relative">
              {/* iPhone 16 Safe Area */}
              <div className="absolute top-0 left-0 right-0 h-[47px] bg-black rounded-t-lg z-50 pointer-events-none">
                <div className="absolute top-[8px] left-1/2 transform -translate-x-1/2 w-[126px] h-[30px] bg-black rounded-full"></div>
              </div>
              <div className="pt-[47px] h-full overflow-hidden flex flex-col">{children}</div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
