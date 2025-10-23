import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Building2, Globe, Users } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch company with all sales reps and their reviews
  const { data: company } = await supabase
    .from("companies")
    .select(
      `
      *,
      sales_reps (
        *,
        reviews (rating)
      )
    `,
    )
    .eq("slug", slug)
    .single()

  if (!company) {
    notFound()
  }

  const reps = company.sales_reps || []
  const totalReviews = reps.reduce((sum, rep) => sum + (rep.reviews?.length || 0), 0)

  // Calculate overall company rating
  const allRatings = reps.flatMap((rep) => rep.reviews?.map((r) => r.rating) || [])
  const avgCompanyRating = allRatings.length > 0 ? allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length : 0

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-8">
        {/* Company Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">{company.name}</h1>
                    {company.industry && <p className="text-lg text-muted-foreground">{company.industry}</p>}
                  </div>
                </div>

                {company.description && <p className="text-foreground mb-4">{company.description}</p>}

                <div className="flex flex-wrap gap-4">
                  {company.website && (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Visit Website</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-2">
                {avgCompanyRating > 0 && (
                  <>
                    <div className="flex items-center gap-2">
                      <Star className="h-8 w-8 fill-primary text-primary" />
                      <span className="text-4xl font-bold text-foreground">{avgCompanyRating.toFixed(1)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Average Rating</p>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{reps.length}</p>
                <p className="text-sm text-muted-foreground">Sales Reps</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{totalReviews}</p>
                <p className="text-sm text-muted-foreground">Total Reviews</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Star className="h-6 w-6 text-primary fill-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  {avgCompanyRating > 0 ? avgCompanyRating.toFixed(1) : "N/A"}
                </p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sales Reps List */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Sales Representatives</h2>

          {reps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reps.map((rep) => {
                const reviews = rep.reviews || []
                const avgRating =
                  reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0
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
                        <p className="text-sm text-muted-foreground">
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
              <p className="text-muted-foreground">No sales reps found for this company</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
