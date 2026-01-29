import React from "react"
import type { Metadata } from 'next'
import { Rajdhani, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const rajdhani = Rajdhani({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading'
});
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-body'
});

export const metadata: Metadata = {
  title: 'LaserCity Lublin - Laserowe Centrum Rozrywki',
  description: 'LaserCity Lublin to obowiązkowy punkt na mapie atrakcji w Lublinie. Oferujemy Laser Tag, Laser Shot, Laser Maze, Magic Boxes, Paintball i Strefę VR. Idealne miejsce na urodziny, wycieczki szkolne, imprezy firmowe i wieczory kawalerskie.',
  keywords: 'laser tag lublin, paintball lublin, strzelnica laserowa, urodziny dla dzieci lublin, atrakcje lublin, VR lublin',
  openGraph: {
    title: 'LaserCity Lublin - Wejdź do gry!',
    description: 'Laserowe Centrum Rozrywki w Lublinie. 6 atrakcji dla dzieci i dorosłych.',
    type: 'website',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <body className={`${rajdhani.variable} ${inter.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
