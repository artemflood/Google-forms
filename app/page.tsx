"use client"

import type React from "react"
import { Provider } from "react-redux"
import { store } from "@/store"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import PricingOverview from "@/components/PricingOverview"
import PricingDetails from "@/components/PricingDetails"
import Advantages from "@/components/Advantages"
import Services from "@/components/Services"
import Portfolio from "@/components/Portfolio"
import Reviews from "@/components/Reviews"
import FAQ from "@/components/FAQ"
import ContactForm from "@/components/ContactForm"
import Footer from "@/components/Footer"

const HomePage: React.FC = () => {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-black">
        <Header />
        <main>
          <Hero />
          <PricingOverview />
          <PricingDetails />
          <Advantages />
          <Services />
          <Portfolio />
          <ContactForm />
          <Reviews />
          <FAQ />
        </main>
        <Footer />
      </div>
    </Provider>
  )
}

export default HomePage
