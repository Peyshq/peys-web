import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Trust } from '@/components/trust'
import { Metrics } from '@/components/metrics'
import { Principles } from '@/components/principles'
import { Industries } from '@/components/industries'
import { Process } from '@/components/process'
import { CaseStudies } from '@/components/case-studies'
import { Articles } from '@/components/articles'
import { FAQ } from '@/components/faq'
import { FinalCTA } from '@/components/final-cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <Hero />

      {/* ── Trusted-by logo marquee ── */}
      <Trust />

      {/* ── Stats / impact band ── */}
      <Metrics />

      {/* ── How we work — principles ── */}
      <Principles />

      {/* ── Industries ── */}
      <Industries />

      {/* ── Process timeline ── */}
      <Process />

      {/* ── Selected work ── */}
      <CaseStudies />

      {/* ── Articles ── */}
      <Articles />

      {/* ── FAQ ── */}
      <FAQ />

      {/* ── Close ── */}
      <FinalCTA />
      <Footer />
    </main>
  )
}
