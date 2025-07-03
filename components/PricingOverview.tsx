"use client"

import type React from "react"

const PricingOverview: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const pricingOptions = [
    { id: 1, price: "550$", label: "м²", target: "pricing-basic" },
    { id: 2, price: "850$", label: "м²", target: "pricing-standard" },
    { id: 3, price: "1300-1500$", label: "м²", target: "pricing-premium" },
  ]

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-black">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-12">Що входить у вартість:</h2>

          <div className="space-y-4 w-full">
            {pricingOptions.map((option, index) => (
              <button
                key={option.id}
                onClick={() => scrollToSection(option.target)}
                className="w-full text-left border-b border-gray-700 pb-6 hover:border-gray-500 transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-gray-400 text-lg mr-4">{String(index + 1).padStart(2, "0")}.</span>
                    <span className="text-4xl lg:text-6xl font-bold text-white group-hover:text-gray-300 transition-colors">
                      {option.price}
                    </span>
                    <span className="text-2xl lg:text-3xl text-gray-400 ml-2">{option.label}</span>
                  </div>
                  <div className="text-gray-400 group-hover:text-white transition-colors">→</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingOverview
