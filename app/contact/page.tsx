import { Header } from "@/components/header"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-50 via-white to-orange-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Get in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
                  Touch
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Ready to transform your hiring process? Let's discuss how MangoDesk can help your organization find the
                right talent, right now.
              </p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  )
}
