"use client"

import { Upload, Brain, CheckCircle } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: "Submit Requirements",
      description: "Share your requirements to help us understand what you're looking for.",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: Brain,
      title: "AI Screening & Interviews",
      description: "Our AI screens resumes and conducts comprehensive interviews with top candidates.",
      color: "from-orange-500 to-pink-500",
    },
    {
      icon: CheckCircle,
      title: "Receive Top Matches",
      description: "Get a curated list of the highest quality candidates ready to onboard.",
      color: "from-pink-500 to-purple-500",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-gray-800 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-yellow-600 dark:text-yellow-400 uppercase tracking-wide mb-4">
            HOW IT WORKS
          </h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            AI that identifies high quality{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600 dark:from-yellow-400 dark:to-orange-400 italic">
              talent at scale
            </span>
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our intelligent platform streamlines the entire hiring process, from initial screening to final selection.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 dark:from-gray-600 to-transparent z-0"></div>
              )}

              {/* Card */}
              <div className="relative bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-600">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-white dark:bg-gray-700 rounded-full border-4 border-gray-100 dark:border-gray-600 flex items-center justify-center shadow-lg">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{index + 1}</span>
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{step.title}</h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
