import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Trust } from '@/components/trust'
import { Services } from '@/components/services'
import { PlatformVisual } from '@/components/platform-visual'
import { CaseStudies } from '@/components/case-studies'
import { Workflow } from '@/components/workflow'
import { FAQ } from '@/components/faq'
import { FinalCTA } from '@/components/final-cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* ── Hero + Trust ── */}
      <Hero />
      <Trust />

      {/* ── Capabilities ── */}
      <Services />
      <PlatformVisual />

      {/* ── Social Proof ── */}
      <CaseStudies />

      {/* ── Process + FAQ ── */}
      <Workflow />
      <FAQ />

      {/* ── Close ── */}
      <FinalCTA />
      <Footer />
    </main>
  )
}
