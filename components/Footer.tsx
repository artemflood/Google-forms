"use client"

import type React from "react"

import { Phone, Mail, MapPin } from "lucide-react"
import { FaTelegram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import Image from 'next/image'
import { LogoFooter } from '@/public/icons/id'

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-black pb-16">
      <div className="container mx-auto">
        <div className="flex items-center pb-12 pl-6">
          <Image src={LogoFooter} alt="Logo"  />
        </div>
        <div className="w-full flex justify-between mb-12">
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Соціальні мережі</h3>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/obelisk.professional/?ref=pl_edit_xav_ig_profile_page_web#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <FaFacebookSquare className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com/obelisk_79011/" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagramSquare className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Telegram">
                <FaTelegram className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <nav className="space-y-3"> <h3 className="text-white font-semibold text-lg mb-4">Меню</h3>
              <button
                onClick={() => scrollToSection("hero")}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Про нас
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Вартість
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Отримати консультацію
              </button>
            </nav>
          </div>
          <div>
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-lg mb-4">Контакти</h3>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <a href="tel:+380666753737" className="text-gray-400 hover:text-white transition-colors">
                  +38 066 675 37 37
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <a href="mailto:ceo.romankovalchyn@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                  ceo.romankovalchyn@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <a href='https://maps.app.goo.gl/ydUfB1fEGQePWVoX8' className="text-gray-400 cursor-pointer hover:text-white transition-colors">Львів, вул. Свенціцького 13/10</a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row text-center mx-auto w-full items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm mx-auto">© {new Date().getFullYear()} OBELISK. Всі права захищені.</p>
            <div className="flex space-x-6 text-sm">
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
