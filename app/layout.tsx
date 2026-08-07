import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import '@/app/globals.css'

export const metadata: Metadata = {
  title: 'Seedling — Crowdfunding',
  description:
    'Seedling is a community crowdfunding platform where you can publish campaigns and back ideas you believe in.',
  openGraph: {
    title: 'Seedling — Crowdfunding',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900">
        <ErrorBoundary>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ErrorBoundary>
      </body>
    </html>
  )
}

