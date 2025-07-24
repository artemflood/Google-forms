"use client"

import { FC } from "react"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from '@/public/icons/id'
import Image from "next/image"

const Header: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const yOffset = -96 // Зміщення на 96px
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset

      window.scrollTo({ top: y, behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`lg:px-0 lg:py:0 px-2 py-4 lg:py-2 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center">
            <Image src={Logo} alt="Logo"  />
          </div>
<div className='flex'>  {/* Desktop Navigation */}
  <nav className="pr-8 hidden lg:flex items-center space-x-8">
    <button
      onClick={() => scrollToSection("advantages")}
      className="text-white hover:text-gray-300 transition-colors font-light"
    >
      Чому ми
    </button>
    <button
      onClick={() => scrollToSection("services")}
      className="text-white hover:text-gray-300 transition-colors font-light"
    >
      Наші послуги
    </button>
    {/*<button
              onClick={() => scrollToSection("portfolio")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Портфоліо
            </button>*/}
  </nav>

  {/* CTA Button */}
  <button
    onClick={() => scrollToSection("contact")}
    className="font-light hidden lg:block px-6 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300"
  >
    Хочу ремонт
  </button></div>


          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 font-light"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mt-4 lg:hidden bg-black/95  backdrop-blur-md">
            <nav className="flex flex-col space-y-8 p-4">
              <button
                onClick={() => scrollToSection("advantages")}
                className="text-white hover:text-gray-300 transition-colors text-left font-light "
              >
                Чому ми?
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-white hover:text-gray-300 transition-colors text-left font-light"
              >
                Наші послуги
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-gray-300 transition-colors text-left font-light"
              >
                Контакти
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
