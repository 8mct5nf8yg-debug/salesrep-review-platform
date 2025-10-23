import { Header } from "@/components/header"
import { SearchHero } from "@/components/search-hero"
import { StatsSection } from "@/components/stats-section"
import { FeaturedReps } from "@/components/featured-reps"

export default function HomePage() {
  return (
    <div className="min-h-screen relative">
      <Header />
      <main className="relative z-10">
        <SearchHero />
        <StatsSection />
        <FeaturedReps />
      </main>
    </div>
  )
}
