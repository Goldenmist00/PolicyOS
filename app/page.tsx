import Navigation from "@/components/navigation"
import Hero3D from "@/components/hero-3d"
import Problem from "@/components/problem"
import Solution from "@/components/solution"
import Verticals from "@/components/verticals"
import Providers from "@/components/providers"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1123]">
      <Navigation />
      <Hero3D />
      <Problem />
      <Solution />
      <Verticals />
      <Providers />
      <CTA />
      <Footer />
    </main>
  )
}
