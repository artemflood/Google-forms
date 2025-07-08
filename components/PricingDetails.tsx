"use client"

import React from 'react'

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Price1, Price2, Price3, Price4, Price5 } from '@/public/icons/id'
import Image, { StaticImageData } from 'next/image'

interface PricingDetailProps {
  id: string
  price: string
  title: string
  features: string[]
 images: (string | StaticImageData)[]
}

const PricingDetail: React.FC<PricingDetailProps> = ({ id, price, title, features, images }) => {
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
    <section id={id} className="h-screen flex items-center bg-gray-900"
             style={{
               backgroundImage: "url('/icons/background_light.png')",
               backgroundSize: "cover",
               backgroundPosition: "center",
             }}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div>
            <div className="mb-8">
              <h3 className="text-4xl lg:text-5xl font-semibold text-white mb-4">
                {price} <span className="text-2xl lg:text-3xl text-gray-400">м²</span>
              </h3>
              <h4 className="text-xl lg:text-2xl text-gray-300 mb-6">{title}</h4>
            </div>

            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start text-gray-300">
                  <span className="text-white mr-3 mt-1">•</span>
                  <span className="text-base lg:text-lg">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-transparent border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg font-medium"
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

            {/* Carousel Controls */}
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

            {/* Dots Indicator */}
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

const PricingDetails: React.FC<PricingDetailsProps> = ({ activeId }) => {
  const pricingPlans = [
    {
      id: "pricing-basic",
      price: "550$",
      title: "Базовий ремонт",
      features: [
        "Cантехнічні, електромонтажні роботи",
        "Cтіни — гіпсова штукатурка, подальше її оздоблення під фарбування миючою фарбою",
        "Вікна — утеплення віконних відкосів",
        "Плитка — середнього формату, плиточні роботи",
        "Підлога — електричний підігрів підлоги у ванній кімнаті та коридорі, зносостійкий ламінат, пластиковий плінтус",
        "Стеля — натяжна, накладні світильники",
        "Двері — пустотілий ДСП/ДВП, якісна фурнітура",
        "Меблі — МДФ",
      ],
      images: [
        Price1,
        Price2,
        Price3,
        Price4,
        Price5
      ],
    },
    {
      id: "pricing-standard",
      price: "850$",
      title: "Стандартний ремонт",
      features: [
        "Сантехнічні, електромонтажні роботи, дистанційне керування опаленням",
        "Стіни — гіпсова штукатурка, подальше її оздоблення під фарбування, додатковий захист від великих тріщин",
        "Вікна — утеплення віконних відкосів",
        "Плитка — середній та дрібний формат, плиточні роботи",
        "Підлога — підігрів підлоги у ванній, коридорі, кухні (електричний, водяний або комбінований), часткове або повне утеплення підлоги, вінілове покриття, ламінат, плінтуса МДФ",
        "Стеля — гіпсокартон, комбінація врізних та накладних світильників, трекові системи",
        "Двері — каркас з сосни або МДФ, якісна фурнітура",
        "Меблі — МДФ шпонований",
      ],
      images: [
        Price1,
        Price2,
        Price3,
        Price4,
        Price5
      ],
    },
    {
      id: "pricing-premium",
      price: "1300-1500$",
      title: "Преміум ремонт",
      features: [
        "Електромонтажні, сантехнічні роботи, дистанційне керування опаленням в кожній окремій кімнаті",
        "Стіни — гіпсова штукатурка, з оздобленням під фарбування зносостійкою фарбою з антибактеріальним ефектом, повний захист від тріщин будь-якого походження",
        "Двері та вікна — масив дерева: дуб, ясен, сосна, встановлюємо двері прихованого монтажу, утеплення віконних відкосів",
        "Плитка — дрібний та великий формат, плиточні роботи",
        "Підлога — водяний підігрів підлоги, її утеплення на всю площу приміщення, дерев’яна підлога, дерев’яний або металевий плінтус",
        "Стеля — гіпсокартон, шумоізоляція, тіньовий профіль з LED підсвіткою, гіпсові врізні світильники або запропонований вами інший варіант",
        "Меблі — дерево",
        "Реалізація індивідуальних дизайнерських рішень будь-якої складності",
      ],
      images: [
        Price1,
        Price2,
        Price3,
        Price4,
        Price5
      ],
    },
  ]

  const activePlan = pricingPlans.find(plan => plan.id === activeId)

  if (!activePlan) return null

  return <PricingDetail key={activePlan.id} {...activePlan} />
}

export default PricingDetails
