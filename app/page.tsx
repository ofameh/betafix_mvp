import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StepsSection from '@/components/StepsSection'
import ServicesShowcaseSection from '@/components/ServicesShowcaseSection'
import StatsSection from '@/components/StatsSection'
import FeaturesSection from '@/components/FeaturesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import FloatingBackground from '@/components/FloatingBackground'

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <StepsSection />
        <ServicesShowcaseSection />
        <StatsSection />
        <FeaturesSection />
        <TestimonialsSection />

        <CTASection />
        <Footer />
      </div>
    </main>
  )
}
