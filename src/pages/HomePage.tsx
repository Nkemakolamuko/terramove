import { HeroSection } from '@/components/sections/HeroSection'
import {
  StatsBanner,
  ServicesOverview,
  FeaturedExperiences,
  WhyChooseUs,
  HowItWorks,
  CTABanner,
} from '@/components/sections/HomeSections'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBanner />
      <FeaturedExperiences />
      <ServicesOverview />
      <WhyChooseUs />
      <TestimonialsSection />
      <HowItWorks />
      <CTABanner />
    </>
  )
}
