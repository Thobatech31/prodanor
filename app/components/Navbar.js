'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          <Link href="/" className="flex items-center gap-3 lg:gap-4 group cursor-pointer">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-black rounded-xl flex items-center justify-center text-white font-black text-xl lg:text-2xl shadow-lg group-hover:bg-red-600 transition-colors duration-300">
              P
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg lg:text-xl leading-none tracking-tight text-black group-hover:text-red-600 transition-colors">PRODANOR</span>
              <span className="text-[10px] lg:text-xs text-gray-400 font-bold tracking-[0.2em] uppercase mt-1">Concepts</span>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-10">
            <a className="text-sm font-semibold text-gray-900 hover:text-red-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-red-600 hover:after:w-full after:transition-all" href="/#">Home</a>
            <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-red-600 hover:after:w-full after:transition-all" href="/#about">About</a>
            <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-red-600 hover:after:w-full after:transition-all" href="/#services">Services</a>
            <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-red-600 hover:after:w-full after:transition-all" href="/#work">Portfolio</a>
            <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-red-600 hover:after:w-full after:transition-all" href="/#team">Team</a>
            <a className="ml-4 px-7 py-3 bg-red-600 text-white text-sm font-bold rounded-full hover:bg-black transition-colors duration-300 shadow-xl shadow-red-600/20 flex items-center gap-2 group" href="/#contact">
              Get a Quote
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-black"
          >
            <span className="text-2xl">{isOpen ? '✕' : '☰'}</span>
          </button>
        </div>
        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <a className="text-sm font-semibold text-gray-900 hover:text-red-600 transition-colors py-2" href="/#" onClick={() => setIsOpen(false)}>Home</a>
              <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors py-2" href="/#about" onClick={() => setIsOpen(false)}>About</a>
              <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors py-2" href="/#services" onClick={() => setIsOpen(false)}>Services</a>
              <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors py-2" href="/#work" onClick={() => setIsOpen(false)}>Portfolio</a>
              <a className="text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors py-2" href="/#team" onClick={() => setIsOpen(false)}>Team</a>
              <a className="px-6 py-3 bg-red-600 text-white text-sm font-bold rounded-full hover:bg-black transition-colors duration-300 text-center" href="/#contact" onClick={() => setIsOpen(false)}>
                Get a Quote
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}