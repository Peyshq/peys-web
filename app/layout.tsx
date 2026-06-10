import { Analytics } from '@vercel/analytics/react'
import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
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
  title: 'PEYS — Build AI Systems That Run Your Business',
  description:
    'PEYS is an AI Systems Company. We design and deploy AI agents, workflow automations, and custom software that eliminate repetitive work, reduce costs, and scale operations.',
  keywords: [
    'AI automation',
    'workflow automation',
    'AI agents',
    'business automation',
    'AI consulting',
    'enterprise AI',
  ],
  openGraph: {
    title: 'PEYS — Build AI Systems That Run Your Business',
    description:
      'We design and deploy AI agents, workflow automations, and custom software that eliminate repetitive work and unlock growth.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PEYS — Build AI Systems That Run Your Business',
    description:
      'We design and deploy AI agents, workflow automations, and custom software that eliminate repetitive work and unlock growth.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/peys-logo.svg',
    shortcut: '/peys-logo.svg',
    apple: '/peys-logo.svg',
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
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
