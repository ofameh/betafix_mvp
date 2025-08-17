import type { Metadata, Viewport } from 'next'
import './globals.css'
import { WaitlistProvider } from '@/contexts/WaitlistContext'
import WaitlistModalWrapper from '@/components/WaitlistModalWrapper'

export const metadata: Metadata = {
  title: 'BetaFix - Artisan Services On-Demand',
  description: 'Get professional artisan services delivered to your doorstep. Plumbers, electricians, mechanics, and more.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased pt-20">
        <WaitlistProvider>
          {children}
          <WaitlistModalWrapper />
        </WaitlistProvider>
      </body>
    </html>
  )
}
