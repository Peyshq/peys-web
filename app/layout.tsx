import { Analytics } from '@vercel/analytics/react'
import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Peys',
  description:
    'We design, build, and deploy custom AI systems for real businesses.',
  keywords: [
    'AI automation',
    'custom AI systems',
    'workflow automation',
    'AI engineering',
    'AI partner',
    'mid-market AI solutions',
  ],
  openGraph: {
    title: 'Peys',
    description:
      'We design, build, and deploy custom AI systems for real businesses.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peys',
    description:
      'We design, build, and deploy custom AI systems for real businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/brand_assets/brand_logo.svg',
    shortcut: '/brand_assets/brand_logo.svg',
    apple: '/brand_assets/brand_logo.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#060606',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} bg-background`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <SmoothScroll />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
