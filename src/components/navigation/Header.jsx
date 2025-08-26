'use client'

import Link from 'next/link'

export default function Header() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/portfolio" className="text-gray-900 hover:text-gray-600 transition-colors">
          Portfolio
        </Link>
        
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-gray-600 transition-colors">
          Your Company
        </Link>
        
        <button 
          onClick={scrollToContact}
          className="text-gray-900 hover:text-gray-600 transition-colors"
        >
          Contact
        </button>
      </nav>
    </header>
  )
}