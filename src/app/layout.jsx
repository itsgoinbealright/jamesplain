// src/app/layout.jsx
import './globals.css'
import { Inter_Tight, Libre_Baskerville } from 'next/font/google'
import Header from '../components/navigation/Header'

const interTight = Inter_Tight({ 
  subsets: ['latin'],
  variable: '--font-inter-tight'
})

const libreBaskerville = Libre_Baskerville({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-baskerville'
})

export const metadata = {
  title: 'Plain James',
  description: 'Interior/Exterior design and build',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${libreBaskerville.variable} ${interTight.className}`}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}
