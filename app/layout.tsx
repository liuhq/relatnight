import type { Metadata } from "next"

import "./_themes"

import "./global.css"
import Footer from "./_components/footer"
import Header from "./_components/header"

export const metadata: Metadata = {
  title: "Relatnight",
  description: "[Developing] Relatnight",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
