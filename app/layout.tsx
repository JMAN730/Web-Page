import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://softbaselabs.com'),
  title: 'Softbase Labs | Web, Apps & Automation',
  description: 'Softbase Labs designs and engineers high-performance websites, applications, CRMs, and AI-powered automations for growing businesses.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Softbase Labs | Web, Apps & Automation',
    description: 'High-performance websites, applications, CRMs, and AI-powered automations built for growth.',
    url: 'https://softbaselabs.com',
    siteName: 'Softbase Labs',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Softbase Labs | Web, Apps & Automation',
    description: 'High-performance websites, applications, CRMs, and AI-powered automations built for growth.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Softbase Labs',
  description: 'Digital product studio building high-performance websites, applications, CRMs, and AI-powered automations.',
  url: 'https://softbaselabs.com',
  email: 'softbaselabs@gmail.com',
  foundingDate: '2023',
  serviceType: ['Web Design', 'Web Development', 'App Development', 'Product Design', 'Automation and AI', 'SEO and Analytics'],
  areaServed: 'United States',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  )
}
