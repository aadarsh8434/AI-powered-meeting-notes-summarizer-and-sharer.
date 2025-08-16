"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Sparkles, Users, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 lg:py-32 transition-colors"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-200/30 dark:bg-yellow-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200/30 dark:bg-orange-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2 border border-yellow-200 dark:border-yellow-400/30">
              <Sparkles className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Backed by Y Combinator</span>
            </div>

            {/* Main heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Right Talent.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600 dark:from-yellow-400 dark:to-orange-400">
                  Right Role.
                </span>{" "}
                Right Now.
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                AI-driven workforce solutions to find, train, and empower global talent. Transform your hiring process
                with intelligent matching and automated training.
              </p>
            </div>

            {/* Search bar */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
              <Input
                placeholder="Search for roles or skills..."
                className="pl-10 h-12 border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:border-yellow-400 focus:ring-yellow-400"
              />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => window.open("https://calendly.com/d/cv68-wg4-ypr", "_blank")}
              >
                <Users className="w-5 h-5 mr-2" />
                Hire Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:border-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-all duration-300 bg-transparent dark:text-white"
                onClick={() => window.open("mailto:founders@mangodesk.com", "_blank")}
              >
                <Zap className="w-5 h-5 mr-2" />
                Get Trained
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-all duration-300"
                onClick={() => window.open("https://calendly.com/d/cv68-wg4-ypr", "_blank")}
              >
                Book a Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">10K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Talents Matched</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">500+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">24hr</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg. Match Time</div>
              </div>
            </div>
          </div>

          {/* Right content - 3D Illustration */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] flex items-center justify-center">
              {/* 3D Sphere */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 dark:from-yellow-400/10 dark:to-orange-500/10 rounded-full blur-xl"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-full border border-gray-300/50 dark:border-gray-600/50 shadow-2xl">
                  {/* Grid pattern */}
                  <div className="absolute inset-4 rounded-full border border-gray-300/30 dark:border-gray-600/30"></div>
                  <div className="absolute inset-8 rounded-full border border-gray-300/20 dark:border-gray-600/20"></div>
                  <div className="absolute inset-12 rounded-full border border-gray-300/10 dark:border-gray-600/10"></div>

                  {/* Floating elements */}
                  <div className="absolute top-8 right-8 w-12 h-12 bg-yellow-400 rounded-full shadow-lg animate-bounce"></div>
                  <div className="absolute bottom-12 left-12 w-8 h-8 bg-orange-500 rounded-full shadow-lg animate-pulse"></div>
                  <div className="absolute top-1/2 left-4 w-6 h-6 bg-pink-400 rounded-full shadow-lg animate-ping"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
