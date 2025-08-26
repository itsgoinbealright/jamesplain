'use client'

import { useScrollPosition } from '../../app/hooks/useScrollPosition'

export default function Logo() {
  const scrollY = useScrollPosition()
  const isScrolled = scrollY > 100

  return (
    <h1 
      className={`font-bold transition-all duration-300 ${
        isScrolled ? 'text-xl text-gray-800' : 'text-2xl text-gray-900'
      }`}
    >
      Your Company
    </h1>
  )
}