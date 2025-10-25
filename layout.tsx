import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Eduardo Pet Shop — Banho e Tosa com Busca e Entrega em Franca",
  description:
    "Banho e Tosa profissional em Franca: R$60, busca e entrega a partir de R$10. Agende pelo WhatsApp +55 16 99232-0582.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
        <Footer />
      </body>
    </html>
  )
}
