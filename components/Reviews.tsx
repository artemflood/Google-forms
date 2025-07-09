"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const Reviews: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const reviews = [
    {
      id: 1,
      name: "Олександр Петренко",
      city: "Львів",
      text: "Дуже задоволений роботою команди OBELISK. Ремонт зробили якісно та в строк. Особливо сподобалась увага до деталей та професіоналізм майстрів. Рекомендую всім!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Капітальний ремонт 3-кімнатної квартири",
    },
    {
      id: 2,
      name: "Марія Коваленко",
      city: "Львів",
      text: "Робили ремонт кухні та ванної. Результат перевершив очікування! Дуже акуратні майстри, все прибирали за собою. Терміни дотримали точно. Дякуємо за чудову роботу!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Ремонт кухні та ванної кімнати",
    },
    {
      id: 3,
      name: "Андрій Мельник",
      city: "Львів",
      text: "Звернувся до OBELISK для повного ремонту квартири. Від початку до кінця все було організовано на найвищому рівні. Дизайн-проект просто неймовірний! Дякую за якісну роботу!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Повний ремонт під ключ з дизайн-проектом",
    },
    {
      id: 4,
      name: "Ірина Савченко",
      city: "Львів",
      text: "Чудова команда! Зробили косметичний ремонт швидко та якісно. Ціни адекватні, матеріали хороші. Обов'язково звернуся ще раз для ремонту дачі.",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Косметичний ремонт квартири",
    },
    {
      id: 5,
      name: "Василь Іванович",
      city: "Львів",
      text: "Робили ремонт офісу нашої компанії. Все зроблено професійно, в термін і в рамках бюджету. Співробітники залишились задоволені новим робочим простором. Дякуємо!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Ремонт офісного приміщення",
    },
    {
      id: 6,
      name: "Оксана Лисенко",
      city: "Львів",
      text: "Неймовірно задоволена результатом! Зробили ремонт дитячої кімнати - все безпечно, красиво і функціонально. Дитина в захваті від нової кімнати. Рекомендую від душі!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Ремонт дитячої кімнати",
    },
    {
      id: 7,
      name: "Тарас Шевченко",
      city: "Львів",
      text: "Звернувся для ремонту ванної кімнати. Зробили все ідеально - від гідроізоляції до останньої плитки. Гарантію дали на 5 років. Через рік все як нове. Дякую команді!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Ремонт ванної кімнати",
    },
    {
      id: 8,
      name: "Наталія Бондаренко",
      city: "Львів",
      text: "Робили ремонт після затоплення сусідами. Швидко приїхали, оцінили ситуацію і за тиждень все відновили. Навіть краще стало ніж було. Професіонали своєї справи!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Відновлювальний ремонт після затоплення",
    },
    {
      id: 9,
      name: "Михайло Коваль",
      city: "Львів",
      text: "Замовляв ремонт балкону з утепленням. Тепер це повноцінна кімната! Якість робіт на найвищому рівні, все акуратно і красиво. Ціна виправдана якістю.",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Утеплення та ремонт балкону",
    },
    {
      id: 10,
      name: "Людмила Гончар",
      city: "Львів",
      text: "Дуже дякую за чудовий ремонт спальні! Створили затишну атмосферу, все продумано до дрібниць. Майстри працювали акуратно, не було пилу і бруду. Рекомендую!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Ремонт спальні з дизайн-проектом",
    },
    {
      id: 11,
      name: "Ігор Семенов",
      city: "Львів",
      text: "Замовляв ремонт кухні-студії. Результат перевершив всі очікування! Простір використано максимально ефективно. Дружина в захваті. Дякуємо за професійну роботу!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Ремонт кухні-студії",
    },
    {
      id: 12,
      name: "Світлана Морозова",
      city: "Львів",
      text: "Робили ремонт у новобудові. Від чорнової до чистової - все на найвищому рівні. Особливо вражена якістю електромонтажних робіт. Все працює ідеально. Дякую!",
      photo: "/placeholder.svg?height=80&width=80",
      project: "Повний ремонт у новобудові",
    },
  ]

  // Кількість відгуків для показу одночасно залежно від розміру екрану
  const getItemsPerSlide = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) return 3 // lg і більше
      if (window.innerWidth >= 768) return 2 // md
      return 1 // sm і менше
    }
    return 3
  }

  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerSlide())

  useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerSlide())
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const totalSlides = Math.ceil(reviews.length / itemsPerSlide)

  // Автоматичне переключення слайдів
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 5000) // Переключення кожні 5 секунд

    return () => clearInterval(interval)
  }, [totalSlides, isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
    setIsAutoPlaying(false) // Зупиняємо автоплей при ручному переключенні
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
    setIsAutoPlaying(false)
  }

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex)
    setIsAutoPlaying(false)
  }

  const getCurrentReviews = () => {
    const startIndex = currentSlide * itemsPerSlide
    return reviews.slice(startIndex, startIndex + itemsPerSlide)
  }

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-gray-900" aria-labelledby="reviews-title">
      <div className="container mx-auto">
        <h2 id="reviews-title" className="text-3xl lg:text-4xl font-semibold text-white mb-12 text-left">
          Відгуки клієнтів
        </h2>

        {/* Carousel Container */}
        <div className="relative px-16 md:px-20">
          {/* Reviews Grid */}
          <div className="overflow-hidden">
            <div
              className="grid gap-8 transition-transform duration-500 ease-in-out"
              style={{
                gridTemplateColumns: `repeat(${itemsPerSlide}, 1fr)`,
              }}
            >
              {getCurrentReviews().map((review) => (
                <div key={review.id} className="bg-black p-6 rounded-lg border border-gray-800">
                  <div className="flex items-start space-x-4 mb-4">
                    <img
                      src={review.photo || "/placeholder.svg"}
                      alt={review.name}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white mb-1">{review.name}</h3>
                      <p className="text-gray-400 text-sm mb-3">{review.city}</p>
                      <p className="text-gray-500 text-xs font-medium">{review.project}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-200 text-black p-4 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 z-10"
                aria-label="Попередні відгуки"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-200 text-black p-4 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 z-10"
                aria-label="Наступні відгуки"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {totalSlides > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                  index === currentSlide ? "bg-white scale-125" : "bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Перейти до слайду ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Reviews


