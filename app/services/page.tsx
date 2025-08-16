import { Header } from "@/components/header"
import { Services } from "@/components/services"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

export default function ServicesPage() {
  const serviceDetails = [
    {
      title: "AI Talent Matching",
      description: "Our proprietary AI algorithm analyzes thousands of data points to match candidates with roles.",
      features: [
        "95% accuracy in skill matching",
        "Cultural fit assessment",
        "Performance prediction modeling",
        "Bias-free candidate evaluation",
        "Real-time matching updates",
      ],
      pricing: "Starting at $299/month",
    },
    {
      title: "AI Interview Platform",
      description: "Automated interview process that evaluates technical skills and soft skills comprehensively.",
      features: [
        "Technical skill assessment",
        "Behavioral interview simulation",
        "Multi-language support",
        "Detailed candidate reports",
        "Integration with ATS systems",
      ],
      pricing: "Starting at $199/month",
    },
    {
      title: "Training & Development",
      description: "Personalized training programs powered by AI to upskill your existing workforce.",
      features: [
        "Personalized learning paths",
        "Progress tracking & analytics",
        "Industry certifications",
        "Skill gap analysis",
        "Team collaboration tools",
      ],
      pricing: "Starting at $149/month",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-50 via-white to-orange-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
                  Services
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Comprehensive AI-powered solutions designed to transform your hiring and training processes.
              </p>
            </div>
          </div>
        </section>

        <Services />

        {/* Detailed Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {serviceDetails.map((service, index) => (
                <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-yellow-600">{service.pricing}</span>
                      <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600">
                        Get Started <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-8 h-80 flex items-center justify-center">
                      <div className="text-6xl">🚀</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
