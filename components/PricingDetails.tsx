"use client"

import { FC } from 'react'

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { StaticImageData } from 'next/image'
import { pricingPlans } from '@/utils/priceHelper';

interface PricingDetailProps {
  id: string
  price: string
  title: string
  features: string[]
 images: (string | StaticImageData)[]
}

const PricingDetail: FC<PricingDetailProps> = ({ id, price, title, features, images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id={id} className="py-8 min-h-full lg:min-h-screen flex items-center bg-gray-900"
             style={{
               backgroundImage: "url('/icons/background_light.png')",
               backgroundSize: "cover",
               backgroundPosition: "center",
             }}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-8">
              <h3 className="text-4xl lg:text-4xl font-semibold text-white mb-4">
                {price} <span className="text-2xl lg:text-3xl text-gray-400">м²</span>
              </h3>
              <h4 className="text-xl lg:text-2xl font-light text-gray-300 mb-6">{title}</h4>
            </div>

            <ul className="space-y-3 mb-8 font-light">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start text-gray-300">
                  <span className="text-white mr-3 mt-1">•</span>
                  <span className="text-base lg:text-lg">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={scrollToContact}
              className="w-full lg:w-fit px-8 py-3 bg-transparent border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg font-light"
            >
              Залишити заявку
            </button>
          </div>

          {/* Right Side - Carousel */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={typeof images[currentImageIndex] === "string" ? images[currentImageIndex] as string : (images[currentImageIndex] as StaticImageData).src}
                alt={`${title} - фото ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              aria-label="Попереднє фото"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              aria-label="Наступне фото"
            >
              <ChevronRight size={24} />
            </button>
            <div className="flex justify-center mt-4 space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-white" : "bg-gray-600"
                  }`}
                  aria-label={`Перейти до фото ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


interface PricingDetailsProps {
  activeId: string
}

const PricingDetails: FC<PricingDetailsProps> = ({ activeId }) => {

  const activePlan = pricingPlans.find(plan => plan.id === activeId)

  if (!activePlan) return null

  return <PricingDetail key={activePlan.id} {...activePlan} />
}

export default PricingDetails
