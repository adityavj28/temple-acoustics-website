import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Acoustics of Ancient Indian Temples',
  description: 'Explore where architecture, sound, and spirituality converge in ancient Indian temple design',
  keywords: 'temple acoustics, Indian architecture, Nada Brahma, sound science, sacred geometry',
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
