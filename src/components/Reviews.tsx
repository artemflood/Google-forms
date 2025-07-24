"use client"

import { FC } from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { reviews } from '@/src/utils/reviewsHelper';

const Reviews: FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)


  const getItemsPerSlide = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) return 3
      if (window.innerWidth >= 768) return 2
      return 1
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

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 5000)

    return () => clearInterval(interval)
  }, [totalSlides, isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
    setIsAutoPlaying(false)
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
        <div className="relative px-16 md:px-20">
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


