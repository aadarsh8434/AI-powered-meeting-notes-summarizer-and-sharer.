import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { Services } from "@/components/services"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { Partners } from "@/components/partners"
import { Team } from "@/components/team"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors">
      <Header />
      <main>
        <HeroSection />
        <HowItWorks />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Partners />
        <Team />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
