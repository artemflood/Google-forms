"use client"

import type React from "react"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from '@/public/icons/id'
import Image from "next/image"


const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent">
      <div className="container mx-auto">
        <div className="flex items-center justify-center h-16 lg:h-20 pt-16 relative">

          <div className="flex items-center">
            <Image src={Logo} alt="Logo"  />
          </div>


          {/* CTA Button */}
          <button
            onClick={() => scrollToSection("contact")}
            className="absolute  right-0 hidden lg:block px-6 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Хочу ремонт
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="absolute right-0 lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mt-4 lg:hidden bg-black/95  backdrop-blur-md">
            <nav className="flex flex-col space-y-4 p-4">
              <button
                onClick={() => scrollToSection("advantages")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                Про нас
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                Послуги
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                Портфоліо
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                Контакти
              </button>
              {/*<button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 self-start"
              >
                Хочу ремонт
              </button>*/}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
