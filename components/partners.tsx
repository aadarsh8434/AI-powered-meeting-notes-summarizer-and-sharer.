"use client"

export function Partners() {
  const partners = [
    { name: "Google", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Microsoft", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Amazon", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Meta", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Netflix", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Spotify", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Uber", logo: "/placeholder.svg?height=40&width=120" },
    { name: "Airbnb", logo: "/placeholder.svg?height=40&width=120" },
  ]

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Industry Leaders</h2>
          <p className="text-gray-600">Join 500+ companies that trust MangoDesk for their talent needs</p>
        </div>

        {/* Partner Logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {partners.map((partner, index) => (
            <div key={index} className="flex items-center justify-center">
              <img
                src={partner.logo || "/placeholder.svg"}
                alt={partner.name}
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
