import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Product Vault',
  description: 'Manage your product catalog',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: '#0f0f0f', color: '#f1f1f1', minHeight: '100vh', margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}