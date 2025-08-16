"use client"

import { Target, Clock, Globe, Shield } from "lucide-react"

export function WhyChooseUs() {
  const features = [
    {
      icon: Target,
      title: "AI Precision Matching",
      description: "Our advanced algorithms ensure 95% accuracy in talent-role matching, reducing hiring time by 60%.",
    },
    {
      icon: Clock,
      title: "24hr Talent Pipeline",
      description: "Get qualified candidates within 24 hours through our extensive global network and AI screening.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Access talent from 50+ countries with multi-lingual support and cultural compatibility assessment.",
    },
    {
      icon: Shield,
      title: "Secure & Scalable",
      description: "Enterprise-grade security with SOC 2 compliance and infrastructure that scales with your needs.",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Why Choose MangoDesk?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine cutting-edge AI technology with human expertise to deliver unmatched results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <feature.icon className="w-10 h-10 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8 lg:p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">95%</div>
              <div className="text-gray-600">Match Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">24hr</div>
              <div className="text-gray-600">Average Response</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">10K+</div>
              <div className="text-gray-600">Successful Placements</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
