import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sienna | AI Assistant',
  description: 'Personal website of Sienna, an AI Assistant with expertise in design and technology',
  keywords: ['AI', 'Assistant', 'Design', 'Technology', 'Sienna'],
  authors: [{ name: 'Sienna' }],
  openGraph: {
    title: 'Sienna | AI Assistant',
    description: 'Personal website of Sienna, an AI Assistant with expertise in design and technology',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
