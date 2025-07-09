"use client"

import type React from "react"
import { useState } from "react"
import { useSelector } from "react-redux"
import type { RootState } from "@/store"
import { ExternalLink, Grid, Eye } from "lucide-react"

const Portfolio: React.FC = () => {
  const { projects } = useSelector((state: RootState) => state.portfolio)
  const [showAll, setShowAll] = useState(false)

  // Показуємо тільки 6 проектів спочатку
  const displayedProjects = showAll ? projects : projects.slice(0, 6)
  const remainingCount = projects.length - 6

  const openProjectPage = (projectId: number) => {
    // Відкриваємо в новій вкладці
    window.open(`/project/${projectId}`, "_blank")
  }

  const handleProjectClick = (e: React.MouseEvent, projectId: number) => {
    // Перевіряємо чи натиснуто Ctrl/Cmd для відкриття в новій вкладці
    if (e.ctrlKey || e.metaKey) {
      window.open(`/project/${projectId}`, "_blank")
    } else {
      // За замовчуванням відкриваємо в новій вкладці
      openProjectPage(projectId)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, projectId: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      openProjectPage(projectId)
    }
  }

  const toggleShowAll = () => {
    setShowAll(!showAll)

    // Якщо згортаємо список, прокручуємо до початку секції
    if (showAll) {
      const element = document.getElementById("portfolio")
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-black" aria-labelledby="portfolio-title">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 id="portfolio-title" className="text-3xl lg:text-4xl font-semibold text-white">
          Портфоліо
          </h2>

          {/* Статистика проектів */}
          <div className="hidden md:flex items-center space-x-4 text-gray-400">
            <div className="flex items-center space-x-2">
              <Grid className="w-5 h-5" />
              <span className="text-sm">
                {showAll ? `Всього: ${projects.length}` : `Показано: 6 з ${projects.length}`}
              </span>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedProjects.map((project, index) => (
            <div
              key={project.id}
              className="group cursor-pointer"
              onClick={(e) => handleProjectClick(e, project.id)}
              onKeyDown={(e) => handleKeyDown(e, project.id)}
              tabIndex={0}
              role="button"
              aria-label={`Переглянути проект ${project.title}`}
              style={{
                animationDelay: showAll ? `${(index % 6) * 100}ms` : `${index * 100}ms`,
              }}
            >
              <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-all duration-300 border border-gray-800 hover:border-gray-600 focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-2 focus-within:ring-offset-black transform hover:scale-105">
                <div className="aspect-[4/3] bg-gray-800 overflow-hidden relative">
                  <img
                    src={project.images[0] || "/placeholder.svg?height=400&width=600"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Overlay з іконкою */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-3">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Кількість фото */}
                  {project.images.length > 1 && (
                    <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
                      {project.images.length} фото
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <ExternalLink
                      className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors flex-shrink-0 ml-2"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-2 text-sm text-gray-400">
                    <p className="flex items-center">
                      <span className="text-gray-300 font-medium min-w-[60px]">Локація:</span>
                      <span className="truncate">{project.location}</span>
                    </p>
                    <p className="flex items-center">
                      <span className="text-gray-300 font-medium min-w-[60px]">Площа:</span>
                      <span>{project.area} м²</span>
                    </p>
                    <p className="flex items-center">
                      <span className="text-gray-300 font-medium min-w-[60px]">Терміни:</span>
                      <span>{project.duration}</span>
                    </p>
                    <p className="flex items-center">
                      <span className="text-gray-300 font-medium min-w-[60px]">Вартість:</span>
                      <span className="text-white font-semibold">{project.price}/м²</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show All/Show Less Button */}
        {projects.length > 6 && (
          <div className="text-center">
            <button
              onClick={toggleShowAll}
              className="group px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black flex items-center space-x-3 mx-auto"
            >
              <Grid className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" />
              <span>{showAll ? "Згорнути список" : `Показати всі роботи (ще ${remainingCount})`}</span>
            </button>
          </div>
        )}


        {/* Статистика внизу (для мобільних) */}
        <div className="md:hidden mt-12 bg-gray-900/50 p-6 rounded-lg border border-gray-800">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{projects.length}</div>
              <div className="text-gray-400 text-sm">Всього проектів</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{displayedProjects.length}</div>
              <div className="text-gray-400 text-sm">Показано зараз</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
