import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Ayushman — Full Stack Developer',
  description:
    'Portfolio of Ayushman, full-stack developer based in Ghaziabad, UP.',
  openGraph: {
    title: 'Ayushman — Full Stack Developer',
    description:
      'Portfolio of Ayushman, full-stack developer building end-to-end digital products and AI-integrated apps.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Ayushman — Full Stack Developer',
    description:
      'Portfolio of Ayushman, full-stack developer based in Ghaziabad, UP.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-mono bg-page text-text-secondary antialiased">
        {children}
      </body>
    </html>
  )
}