import HeroSection from '@/components/sections/hero-section'
import AICapabilities from '@/components/sections/ai-capabilities'
import ServicesOverview from '@/components/sections/services-overview'
import TestimonialsSection from '@/components/sections/testimonials-section'
import ProcessTimeline from '@/components/sections/process-timeline'
import FAQSection from '@/components/sections/faq-section'
import CTASection from '@/components/sections/cta-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AICapabilities />
      <ServicesOverview />
      <TestimonialsSection />
      <ProcessTimeline />
      <FAQSection />
      <CTASection />
    </>
  )
}
