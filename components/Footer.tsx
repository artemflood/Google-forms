"use client"

import type React from "react"

import { Phone, Mail, MapPin } from "lucide-react"
import { FaYoutube } from "react-icons/fa";
import { AiOutlineLinkedin } from "react-icons/ai";
import { AiFillTikTok } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa6";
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
    <footer className="pt-16 pb-16 bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#121212]">
      <div className="container mx-auto">
        <div className="flex items-center pb-12 pl-6">
          <Image src={LogoFooter} alt="Logo"  />
        </div>
        <div className="w-full flex justify-between mb-12">
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Соціальні мережі</h3>
            <div className="space-x-4 flex justify-center">
              <a title="YouTube" href="https://www.youtube.com/@OBELISK_79011" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube">
                <FaYoutube className="w-6 h-6" />
              </a>
              <a title="Linkedin" href="https://www.linkedin.com/in/obelisk-%D0%B1%D1%83%D0%B4%D1%96%D0%B2%D0%B5%D0%BB%D1%8C%D0%BD%D0%B0-%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D1%96%D1%8F-78039636b/" className="text-gray-400 hover:text-white transition-colors" aria-label="Linkedin">
                <AiOutlineLinkedin className="w-6 h-6" />
              </a>
              <a title="TikTok" href="https://www.tiktok.com/@obelisk_remont?_t=ZM-8xk2M585ZDS&_r=1" className="text-gray-400 hover:text-white transition-colors" aria-label="TikTok">
                <AiFillTikTok className="w-6 h-6" />
              </a>
              <a title="Instagram" href="https://www.instagram.com/obelisk_79011/" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagram className="w-6 h-6" />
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
                <a href="tel:+380636644132" className="text-gray-400 hover:text-white transition-colors">
                  +38 063 664 41 32
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <a href="mailto:obelisk79011@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                  obelisk79011@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <a href='https://maps.app.goo.gl/duFjy3enyZq6YScM9' className="text-gray-400 cursor-pointer hover:text-white transition-colors">Львів, вул. Шота Руставелі 13</a>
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
