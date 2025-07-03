"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { useRouter } from "next/navigation"
import type { RootState } from "@/store"
import { ChevronLeft, ChevronRight, X, ArrowLeft, Home, ExternalLink } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

interface ProjectPageProps {
  projectId: number
}

const ProjectPage: React.FC<ProjectPageProps> = ({ projectId }) => {
  const { projects } = useSelector((state: RootState) => state.portfolio)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)
  const router = useRouter()

  const project = projects.find((p) => p.id === projectId)

  useEffect(() => {
    if (!project) {
      router.push("/")
    }
  }, [project, router])

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">Проект не знайдено</h1>
          <button
            onClick={() => window.close()}
            className="px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors mr-4"
          >
            Закрити вкладку
          </button>
          <button
            onClick={() => window.open("/", "_self")}
            className="px-6 py-3 bg-transparent border border-white text-white rounded-lg hover:bg-white hover:text-black transition-colors"
          >
            На головну
          </button>
        </div>
      </div>
    )
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length)
  }

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back()
    } else {
      window.close()
    }
  }

  const goHome = () => {
    window.open("/", "_self")
  }

  const scrollToContact = () => {
    window.open("/#contact", "_self")
  }

  const openOtherProject = (otherProjectId: number) => {
    window.open(`/project/${otherProjectId}`, "_blank")
  }

  // Отримуємо інші проекти для рекомендацій
  const otherProjects = projects.filter((p) => p.id !== projectId).slice(0, 3)

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main className="pt-20">
        <div className="container mx-auto py-16">
          {/* Navigation */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={goBack}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black rounded-sm"
            >
              <ArrowLeft className="w-5 h-5" />
              Назад
            </button>
            <span className="text-gray-600">|</span>
            <button
              onClick={goHome}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black rounded-sm"
            >
              <Home className="w-5 h-5" />
              Головна
            </button>
          </div>

          {/* Project Header */}
          <div className="mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">{project.title}</h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-300">
              <div>
                <span className="text-white font-semibold">Локація:</span>
                <p>{project.location}</p>
              </div>
              <div>
                <span className="text-white font-semibold">Площа:</span>
                <p>{project.area} м²</p>
              </div>
              <div>
                <span className="text-white font-semibold">Терміни:</span>
                <p>{project.duration}</p>
              </div>
              <div>
                <span className="text-white font-semibold">Вартість:</span>
                <p>{project.price}/м²</p>
              </div>
            </div>
          </div>

          {/* Project Description */}
          <div className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">Опис проекту</h2>
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
              <p className="text-lg text-gray-300 leading-relaxed">{project.description}</p>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">Фотогалерея</h2>

            {/* Main Image */}
            <div className="relative mb-6">
              <div className="aspect-[16/10] bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src={project.images[currentImageIndex] || "/placeholder.svg?height=600&width=800"}
                  alt={`${project.title} - фото ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setIsImageModalOpen(true)}
                />
              </div>

              {/* Carousel Controls */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Попереднє фото"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Наступне фото"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {project.images.length}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {project.images.length > 1 && (
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {project.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square bg-gray-800 rounded-lg overflow-hidden border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-white ${
                      index === currentImageIndex ? "border-white" : "border-transparent hover:border-gray-500"
                    }`}
                    aria-label={`Переглянути фото ${index + 1}`}
                  >
                    <img
                      src={image || "/placeholder.svg?height=200&width=200"}
                      alt={`${project.title} - мініатюра ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Details */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Особливості проекту</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Сучасний дизайн інтер'єру</li>
                <li>• Якісні матеріали преміум класу</li>
                <li>• Енергоефективні рішення</li>
                <li>• Індивідуальний підхід до планування</li>
                <li>• Дотримання всіх термінів виконання</li>
                <li>• Гарантія на всі види робіт</li>
              </ul>
            </div>

            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Використані матеріали</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Керамічна плитка преміум класу</li>
                <li>• Натуральний паркет або ламінат</li>
                <li>• Натяжні стелі з підсвічуванням</li>
                <li>• Якісна сантехніка європейських брендів</li>
                <li>• Сучасне LED освітлення</li>
                <li>• Екологічні фарби та покриття</li>
              </ul>
            </div>
          </div>

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">Інші наші проекти</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {otherProjects.map((otherProject) => (
                  <div
                    key={otherProject.id}
                    className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-all duration-300 border border-gray-800 hover:border-gray-600 cursor-pointer group"
                    onClick={() => openOtherProject(otherProject.id)}
                  >
                    <div className="aspect-[4/3] bg-gray-800 overflow-hidden">
                      <img
                        src={otherProject.images[0] || "/placeholder.svg?height=300&width=400"}
                        alt={otherProject.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold text-white group-hover:text-gray-300 transition-colors">
                          {otherProject.title}
                        </h4>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                      </div>
                      <p className="text-sm text-gray-400 mt-1">{otherProject.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div className="text-center bg-gray-900 p-8 rounded-lg border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-4">Сподобався проект?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Ми можемо створити щось подібне або повністю унікальне спеціально для вас. Залиште заявку і отримайте
              безкоштовну консультацію нашого спеціаліста.
            </p>
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              Замовити консультацію
            </button>
          </div>
        </div>

        {/* Image Modal */}
        {isImageModalOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-7xl max-h-full">
              <img
                src={project.images[currentImageIndex] || "/placeholder.svg?height=800&width=1200"}
                alt={`${project.title} - фото ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
              <button
                onClick={() => setIsImageModalOpen(false)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Закрити галерею"
              >
                <X size={24} />
              </button>

              {/* Modal Navigation */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Попереднє фото"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Наступне фото"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Modal Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                {currentImageIndex + 1} / {project.images.length}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default ProjectPage
