import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TrailerSection } from "@/components/trailer-section"
import { GallerySection } from "@/components/gallery-section"
import { AboutSection } from "@/components/about-section"
import { SpecsSection } from "@/components/specs-section"
import { CommunitySection } from "@/components/community-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrailerSection />
      <GallerySection />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="h-px bg-border" />
      </div>
      <AboutSection />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="h-px bg-border" />
      </div>
      <SpecsSection />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="h-px bg-border" />
      </div>
      <CommunitySection />
      <CTASection />
      <Footer />
    </main>
  )
}
