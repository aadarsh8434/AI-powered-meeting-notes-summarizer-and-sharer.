import { Header } from "@/components/header"
import { Team } from "@/components/team"
import { Footer } from "@/components/footer"
import { WhyChooseUs } from "@/components/why-choose-us"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-50 via-white to-orange-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                About{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
                  MangoDesk
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We're revolutionizing the way companies find, evaluate, and hire talent through cutting-edge AI
                technology. Our mission is to create perfect matches between exceptional talent and the right
                opportunities.
              </p>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
                <p className="text-gray-700 leading-relaxed">
                  Founded by experienced engineers and entrepreneurs, MangoDesk was born from the frustration of
                  inefficient hiring processes. We've experienced firsthand how difficult it can be to find the right
                  talent quickly and accurately. That's why we built an AI-powered platform that eliminates bias,
                  reduces time-to-hire, and ensures quality matches every time.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Team />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  )
}
