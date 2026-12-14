import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

import { brand } from '@/lib/brand'
import { ThemeProvider } from '@/components/theme-provider'
import { MoodProvider } from '@/components/mood-provider'
import { CursorGlow, CursorFollower } from '@/components/cursor-glow'

const siteUrl = brand.siteUrl
const title = `${brand.name} — Software Studio, Tech Academy & Security Labs`
const description =
  `${brand.name} builds production web applications and business systems, delivers hands-on online training in Blockchain, FinTech & AWS Cloud, and develops security and Web3 products in Prishtina, Kosovo.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${brand.name}`,
  },
  description,
  keywords: [
    brand.name,
    'Valon Zuka',
    'Software Studio Kosovo',
    'Blockchain Course Kosovo',
    'AWS Cloud Training',
    'FinTech Blockchain',
    'Full-Stack Development',
    'Smart Contract Security',
  ],
  authors: [{ name: brand.founder.name, url: siteUrl }],
  creator: brand.founder.name,
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description,
    siteName: brand.name,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased font-sans">
        <ThemeProvider>
          <MoodProvider>
            {children}
            <CursorGlow />
            <CursorFollower />
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </MoodProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
