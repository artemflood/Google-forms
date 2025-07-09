"use client"

import type React from "react"

interface PricingOverviewProps {
  activeId: string
  setActiveId: (id: string) => void
}

const PricingOverview: React.FC<PricingOverviewProps> = ({ activeId, setActiveId }) => {
  const pricingOptions = [
    { id: "pricing-basic", price: "550$", label: "м²" },
    { id: "pricing-standard", price: "850$", label: "м²" },
    { id: "pricing-premium", price: "1300-1500$", label: "м²" },
  ]

  return (
    <section id="pricing" className="py-12 lg:py-12 bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#121212]
">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-12">Що входить у вартість:</h2>

        <div className="space-y-4 w-full">
          {pricingOptions.map((option, index) => (
            <button
              key={option.id}
              onClick={() => setActiveId(option.id)}
              className={`w-full text-left border-b pb-6 transition-colors group ${
                activeId === option.id ? "border-gray-500" : "border-gray-700 hover:border-gray-500"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-gray-400 text-lg mr-4">{String(index + 1).padStart(2, "0")}.</span>
                  <span className="text-4xl lg:text-4xl font-bold text-white group-hover:text-gray-300 transition-colors">
                    {option.price}
                  </span>
                  <span className="text-2xl lg:text-2xl text-gray-400 ml-2">{option.label}</span>
                </div>
                <div className="text-gray-400 group-hover:text-white transition-colors">→</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingOverview
