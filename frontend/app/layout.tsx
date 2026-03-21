import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BBQ Screener - Texas BBQ Rankings',
  description: 'Discover and rank the best Texas BBQ restaurants. Vote with your email.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950">
        {children}
      </body>
    </html>
  )
}
