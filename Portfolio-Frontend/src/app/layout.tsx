import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import { SmoothScroll } from '@/components/providers/smooth-scroll'
import { SITE_CONFIG, PROFILE_IMAGE } from '@/lib/constants'

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: '%s | Devendra Dhurvey',
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: 'Devendra Dhurvey' }],
  creator: 'Devendra Dhurvey',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: PROFILE_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Devendra Dhurvey - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: 'Building scalable, meaningful, and socially impactful technology',
    creator: '@devendra',
    images: [PROFILE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg', sizes: 'any' },
    ],
    apple: [
      { url: 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg', sizes: '180x180' },
    ],
    other: [
      {
        rel: 'android-chrome-512x512',
        url: 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg',
      },
    ],
  },
  manifest: '/site.webmanifest',
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Toaster />
      </body>
    </html>
  )
}
