import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Building2 } from "lucide-react"
import Link from "next/link"

export default async function BrowsePage() {
  const supabase = await createClient()

  const { data: reps } = await supabase
    .from("sales_reps")
    .select(
      `
      *,
      companies (name, slug),
      reviews (rating)
    `,
    )
    .order("first_name")

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Browse Sales Reps</h1>
          <p className="text-muted-foreground">Explore all sales representatives in our database</p>
        </div>

        {reps && reps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reps.map((rep) => {
              const reviews = rep.reviews || []
              const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0
              const reviewCount = reviews.length

              return (
                <Link key={rep.id} href={`/rep/${rep.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">
                            {rep.first_name} {rep.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground">{rep.title}</p>
                        </div>
                        {avgRating > 0 && (
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span>{avgRating.toFixed(1)}</span>
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        <span>{rep.companies?.name}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No sales reps found</p>
          </Card>
        )}
      </main>
    </div>
  )
}
