import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { StatsSection } from "@/components/sections/stats-section"
import { AttractionsSection } from "@/components/sections/attractions-section"
import { EventsSection } from "@/components/sections/events-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { TrustedBySection } from "@/components/sections/trusted-by-section"
import { CTASection } from "@/components/sections/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <AttractionsSection />
      <EventsSection />
      <GallerySection />
      <TestimonialsSection />
      <TrustedBySection />
      <CTASection />
    </>
  )
}
