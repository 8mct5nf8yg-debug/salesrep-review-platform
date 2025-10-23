import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Star, Building2, Mail, Linkedin, ThumbsUp, ThumbsDown, Calendar } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import Image from "next/image"

export default async function RepProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch rep with company and reviews
  const { data: rep } = await supabase
    .from("sales_reps")
    .select(
      `
      *,
      companies (name, slug, industry, website),
      reviews (
        *,
        profiles (display_name)
      )
    `,
    )
    .eq("slug", slug)
    .single()

  if (!rep) {
    notFound()
  }

  const reviews = rep.reviews || []
  const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0

  // Calculate rating distribution
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: reviews.length > 0 ? (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100 : 0,
  }))

  const recommendCount = reviews.filter((r) => r.would_recommend).length
  const recommendPercentage = reviews.length > 0 ? (recommendCount / reviews.length) * 100 : 0

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-8">
        {/* Rep Header */}
        <Card className="glass-card mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex gap-6 flex-1">
                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0 ring-4 ring-primary/20">
                  <Image
                    src={rep.headshot_url || "/placeholder.svg?height=128&width=128&query=professional+headshot"}
                    alt={`${rep.first_name} ${rep.last_name}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {rep.first_name} {rep.last_name}
                  </h1>
                  <p className="text-lg text-muted-foreground mb-4">{rep.title}</p>

                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-5 w-5" />
                      <Link
                        href={`/company/${rep.companies?.slug}`}
                        className="hover:text-foreground transition-colors"
                      >
                        {rep.companies?.name}
                      </Link>
                    </div>
                    {rep.email && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-5 w-5" />
                        <a href={`mailto:${rep.email}`} className="hover:text-foreground transition-colors">
                          {rep.email}
                        </a>
                      </div>
                    )}
                    {rep.linkedin_url && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Linkedin className="h-5 w-5" />
                        <a
                          href={rep.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground transition-colors"
                        >
                          LinkedIn
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-2">
                <div className="flex items-center gap-2">
                  <Star className="h-8 w-8 fill-primary text-primary" />
                  <span className="text-4xl font-bold text-foreground">{avgRating.toFixed(1)}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
                </p>
                <Button asChild className="mt-2">
                  <Link href={`/submit-review?rep=${rep.slug}`}>Write a Review</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Reviews */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Reviews</h2>

              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <Card key={review.id} className="glass-card">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`h-4 w-4 ${
                                      star <= review.rating
                                        ? "fill-primary text-primary"
                                        : "fill-muted text-muted-foreground"
                                    }`}
                                  />
                                ))}
                              </div>
                              {review.verified && (
                                <Badge variant="secondary" className="text-xs">
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <CardTitle className="text-lg">{review.title}</CardTitle>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(review.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-foreground mb-4">{review.review_text}</p>

                        {review.pros && (
                          <div className="mb-3">
                            <div className="flex items-center gap-2 mb-1">
                              <ThumbsUp className="h-4 w-4 text-green-600" />
                              <span className="font-semibold text-sm">Pros</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.pros}</p>
                          </div>
                        )}

                        {review.cons && (
                          <div className="mb-3">
                            <div className="flex items-center gap-2 mb-1">
                              <ThumbsDown className="h-4 w-4 text-red-600" />
                              <span className="font-semibold text-sm">Cons</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.cons}</p>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <p className="text-sm text-muted-foreground">
                            By {review.profiles?.display_name || "Anonymous"}
                          </p>
                          {review.would_recommend && (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Recommends
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="glass-card p-12 text-center">
                  <p className="text-muted-foreground mb-4">No reviews yet. Be the first to review this rep!</p>
                  <Button asChild>
                    <Link href={`/submit-review?rep=${rep.slug}`}>Write the First Review</Link>
                  </Button>
                </Card>
              )}
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Rating Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="text-sm font-medium w-8">{rating}★</span>
                    <Progress value={percentage} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Recommendation Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-4xl font-bold text-foreground mb-2">{recommendPercentage.toFixed(0)}%</p>
                  <p className="text-sm text-muted-foreground">
                    {recommendCount} out of {reviews.length} reviewers recommend this rep
                  </p>
                </div>
              </CardContent>
            </Card>

            {rep.companies && (
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Company Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{rep.companies.name}</p>
                    {rep.companies.industry && (
                      <p className="text-sm text-muted-foreground">{rep.companies.industry}</p>
                    )}
                  </div>
                  {rep.companies.website && (
                    <a
                      href={rep.companies.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      Visit Website
                    </a>
                  )}
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href={`/company/${rep.companies.slug}`}>View All Reps at {rep.companies.name}</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
