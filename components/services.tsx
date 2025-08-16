"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Users, Video, Settings } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Brain,
      title: "AI Trainer Platform",
      description: "Advanced AI-powered training modules that adapt to individual learning styles and career goals.",
      features: ["Personalized Learning Paths", "Real-time Progress Tracking", "Industry Certifications"],
    },
    {
      icon: Users,
      title: "Talent Matching Engine",
      description:
        "Intelligent matching system that connects the right talent with the perfect role using advanced algorithms.",
      features: ["Skills Assessment", "Cultural Fit Analysis", "Performance Prediction"],
    },
    {
      icon: Video,
      title: "AI Interview Simulator",
      description:
        "Practice interviews with our AI interviewer that provides detailed feedback and improvement suggestions.",
      features: ["Mock Interviews", "Behavioral Analysis", "Communication Coaching"],
    },
    {
      icon: Settings,
      title: "Corporate Onboarding Automation",
      description: "Streamlined onboarding process that gets new hires productive faster with automated workflows.",
      features: ["Digital Documentation", "Automated Workflows", "Progress Monitoring"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Services & Products</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI-powered solutions for modern workforce management and talent development.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 shadow-lg bg-white/80 backdrop-blur-sm"
            >
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{service.title}</CardTitle>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
