'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function PortfolioDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="text-gray-900 hover:text-gray-600 transition-colors">
        Portfolio
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-md shadow-lg py-2 min-w-[150px]">
          <Link 
            href="/portfolio" 
            className="block px-4 py-2 text-gray-800 hover:bg-gray-50 transition-colors"
          >
            View All Work
          </Link>
        </div>
      )}
    </div>
  )
}