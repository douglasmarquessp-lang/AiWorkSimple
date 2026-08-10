import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AIWorkSimple — Work Smarter. Simplify More. With AI.',
    template: '%s | AIWorkSimple',
  },
  description: 'Discover the best AI tools, workflows, and productivity strategies to save time, automate repetitive work, and get more done.',
  openGraph: {
    title: 'AIWorkSimple — Work Smarter. Simplify More. With AI.',
    description: 'Discover the best AI tools, workflows, and productivity strategies to save time, automate repetitive work, and get more done.',
    url: SITE_URL,
    siteName: 'AIWorkSimple',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [{ media: '(prefers-color-scheme: light)', color: 'white' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
