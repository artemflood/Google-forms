export interface Project {
  id: number
  title: string
  location: string
  area: number
  duration: string
  images: string[]
  description: string
  price: string
}

export interface Review {
  id: number
  name: string
  city: string
  text: string
  photo: string
  rating: number
}

export interface Service {
  id: number
  title: string
  description: string
  icon: string
}

export interface Advantage {
  id: number
  title: string
  description: string
  icon: string
}

export interface PricingPlan {
  id: number
  price: string
  title: string
  features: string[]
  images: string[]
}

export interface ContactFormData {
  name: string
  phone: string
  message: string
  repairType: string
}

export interface FAQItem {
  id: number
  question: string
  answer: string
}
