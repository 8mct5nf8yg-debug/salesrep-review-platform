import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Star, Users } from "lucide-react"
import Link from "next/link"

export default async function CompaniesPage() {
  const supabase = await createClient()

  const { data: companies } = await supabase
    .from("companies")
    .select(
      `
      *,
      sales_reps (
        id,
        reviews (rating)
      )
    `,
    )
    .order("name")

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Browse Companies</h1>
          <p className="text-muted-foreground">Explore sales representatives by company</p>
        </div>

        {companies && companies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => {
              const reps = company.sales_reps || []
              const allRatings = reps.flatMap((rep) => rep.reviews?.map((r) => r.rating) || [])
              const avgRating =
                allRatings.length > 0 ? allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length : 0
              const totalReviews = reps.reduce((sum, rep) => sum + (rep.reviews?.length || 0), 0)

              return (
                <Link key={company.id} href={`/company/${company.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">{company.name}</h3>
                            {company.industry && <p className="text-sm text-muted-foreground">{company.industry}</p>}
                          </div>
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
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>
                            {reps.length} {reps.length === 1 ? "rep" : "reps"}
                          </span>
                        </div>
                        <span>
                          {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No companies found</p>
          </Card>
        )}
      </main>
    </div>
  )
}
