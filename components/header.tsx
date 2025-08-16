"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "how-it-works","services", "about", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const isActive = (section: string) => activeSection === section

  if (!mounted) {
    return null
  }

  return (
    <header className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🥭</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">MangoDesk</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors ${
                isActive("home")
                  ? "text-yellow-600 dark:text-yellow-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
              }`}
            >
              Home
            </Link>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className={`transition-colors ${
                isActive("how-it-works")
                  ? "text-yellow-600 dark:text-yellow-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
              }`}
            >
              How it works
            </button>
            <Link
              href="/services"
              className={`transition-colors ${
                isActive("services")
                  ? "text-yellow-600 dark:text-yellow-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
              }`}
            >
              Services
            </Link>
            <Link
              href="/about"
              className={`transition-colors ${
                isActive("about")
                  ? "text-yellow-600 dark:text-yellow-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
              }`}
            >
              About us
            </Link>
            <Link
              href="/contact"
              className={`transition-colors ${
                isActive("contact")
                  ? "text-yellow-600 dark:text-yellow-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Theme Toggle & CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              className="text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
              onClick={() => window.open("mailto:founders@mangodesk.com", "_blank")}
            >
              Email the founders
            </Button>
            <Button
              className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 text-white"
              onClick={() => window.open("https://calendly.com/d/cv68-wg4-ypr", "_blank")}
            >
              Book a call
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-gray-700 dark:text-gray-300"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <button className="text-gray-700 dark:text-gray-300" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 dark:border-gray-800">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className={`transition-colors ${
                  isActive("home")
                    ? "text-yellow-600 dark:text-yellow-400 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
                }`}
              >
                Home
              </Link>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className={`text-left transition-colors ${
                  isActive("how-it-works")
                    ? "text-yellow-600 dark:text-yellow-400 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
                }`}
              >
                How it works
              </button>
              <Link
                href="/about"
                className={`transition-colors ${
                  isActive("about")
                    ? "text-yellow-600 dark:text-yellow-400 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
                }`}
              >
                About us
              </Link>
              <Link
                href="/services"
                className={`transition-colors ${
                  isActive("services")
                    ? "text-yellow-600 dark:text-yellow-400 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
                }`}
              >
                Services
              </Link>
              <Link
                href="/contact"
                className={`transition-colors ${
                  isActive("contact")
                    ? "text-yellow-600 dark:text-yellow-400 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400"
                }`}
              >
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Button
                  variant="ghost"
                  className="justify-start text-gray-700 dark:text-gray-300"
                  onClick={() => window.open("mailto:founders@mangodesk.com", "_blank")}
                >
                  Email the founders
                </Button>
                <Button
                  className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 text-white justify-start"
                  onClick={() => window.open("https://calendly.com/d/cv68-wg4-ypr", "_blank")}
                >
                  Book a call
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
