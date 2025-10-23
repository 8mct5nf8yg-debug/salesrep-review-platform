import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Building2, TrendingUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export async function FeaturedReps() {
  const supabase = await createClient()

  // Fetch sales reps with their companies and review stats
  const { data: reps } = await supabase
    .from("sales_reps")
    .select(
      `
      *,
      companies (name, slug),
      reviews (rating, would_recommend)
    `,
    )
    .limit(6)

  if (!reps || reps.length === 0) {
    return null
  }

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-6 py-2 rounded-full glass-card">
            <span className="text-sm font-medium text-primary flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Top Rated This Month
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Featured Sales Reps</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover top-rated representatives from leading SaaS companies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reps.map((rep) => {
            const reviews = rep.reviews || []
            const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0
            const reviewCount = reviews.length
            const recommendCount = reviews.filter((r) => r.would_recommend).length
            const recommendRate = reviewCount > 0 ? Math.round((recommendCount / reviewCount) * 100) : 0

            return (
              <Link key={rep.id} href={`/rep/${rep.slug}`}>
                <Card className="glass-card-hover cursor-pointer h-full overflow-hidden group border-2">
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center mb-6">
                      <div className="relative w-28 h-28 mb-4">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-75 blur-md group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-white/50 shadow-xl">
                          <Image
                            src={
                              rep.headshot_url ||
                              `/placeholder.svg?height=112&width=112&query=professional+headshot+${rep.first_name}+${rep.last_name}`
                            }
                            alt={`${rep.first_name} ${rep.last_name}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {rep.first_name} {rep.last_name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{rep.title}</p>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Building2 className="h-4 w-4" />
                        <span className="font-medium">{rep.companies?.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 flex-wrap">
                      {avgRating > 0 && (
                        <Badge className="glass-card px-4 py-2 flex items-center gap-2 border-primary/30">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span className="font-bold text-base">{avgRating.toFixed(1)}</span>
                        </Badge>
                      )}

                      <Badge variant="outline" className="glass-card px-4 py-2 border-accent/30">
                        <span className="text-sm">
                          <span className="font-bold">{reviewCount}</span> {reviewCount === 1 ? "review" : "reviews"}
                        </span>
                      </Badge>

                      {recommendRate > 0 && (
                        <Badge variant="outline" className="glass-card px-4 py-2 border-secondary/30">
                          <span className="text-sm">
                            <span className="font-bold">{recommendRate}%</span> recommend
                          </span>
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
