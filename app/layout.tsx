import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin", "cyrillic"] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://obelisk-renovation.com"),
  title: "OBELISK - Ремонт квартир під ключ у Львові | Професійні ремонтні роботи",
  description:
    "OBELISK - професійна компанія з ремонту квартир під ключ у Львові. Косметичний та капітальний ремонт, дизайн-проєкти, гарантія до 5 років. ☎️ +38 066 675 37 37",
  keywords:
    "ремонт квартир Львів, ремонт під ключ, косметичний ремонт, капітальний ремонт, дизайн проект, ремонтні роботи Львів, OBELISK",
  authors: [{ name: "OBELISK" }],
  creator: "OBELISK",
  publisher: "OBELISK",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: "/",
    siteName: "OBELISK - Ремонт квартир Львів",
    title: "OBELISK - Ремонт квартир під ключ у Львові",
    description: "Професійні ремонтні роботи під ключ у Львові. Гарантія якості, дотримання термінів, прозорі ціни.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OBELISK - Ремонт квартир Львів",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OBELISK - Ремонт квартир під ключ у Львові",
    description: "Професійні ремонтні роботи під ключ у Львові. Гарантія якості, дотримання термінів.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk" className="scroll-smooth">
      <head>
        <title></title>
        <link rel="icon"  />
        <link rel="apple-touch-icon"  />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "OBELISK",
              description: "Професійна компанія з ремонту квартир під ключ у Львові",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://obelisk-renovation.com",
              telephone: "+380666753737",
              email: "artemflood@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "вул. Свенціцького 13/10",
                addressLocality: "Львів",
                addressCountry: "UA",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "49.8397",
                longitude: "24.0297",
              },
              openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-16:00"],
              priceRange: "$550-$1500",
              serviceArea: {
                "@type": "City",
                name: "Львів",
              },
            }),
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
