import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blinks Salon - Premium Hair & Beauty Services',
  description: 'Experience luxury hair care and beauty services at Blinks Salon',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
