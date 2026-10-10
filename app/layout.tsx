import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'Ly Tech | Desenvolvimento Web Profissional',
  description: 'Transformamos ideias em experiências digitais. Especialistas em e-commerce, sites institucionais e ferramentas de link na bio.',
  icons: {
    icon: '/images/ly-tech-favicon.jpeg',
    shortcut: '/images/ly-tech-favicon.jpeg',
    apple: '/images/ly-tech-favicon.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
