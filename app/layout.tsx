import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/navigation'
import Footer from '@/components/layout/footer'
import ChatbotWidget from '@/components/chatbot/chatbot-widget'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: { default: 'Cyfotechy - AI, Research, Technology & Strategy', template: '%s | Cyfotechy' },
  description: 'Transform your business with AI consulting, equity research, technology development, and strategic advisory services.',
  openGraph: {
    title: 'Cyfotechy - AI, Research, Technology & Strategy',
    description: 'Transform your business with AI consulting, equity research, technology development, and strategic advisory services.',
    url: 'https://cyfotechy.com',
    siteName: 'Cyfotechy',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cyfotechy - AI, Research, Technology & Strategy',
    description: 'Transform your business with AI consulting, equity research, technology development, and strategic advisory services.',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f8ff' },
    { media: '(prefers-color-scheme: dark)', color: '#050510' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  )
}
