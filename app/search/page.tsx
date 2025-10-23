import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, Building2, Search } from "lucide-react"
import Link from "next/link"

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams
  const query = params.q || ""
  const supabase = await createClient()

  let reps = []

  if (query) {
    const { data } = await supabase
      .from("sales_reps")
      .select(
        `
        *,
        companies (name, slug),
        reviews (rating)
      `,
      )
      .or(`first_name.ilike.%${query}%,last_name.ilike.%${query}%`)

    const { data: companyReps } = await supabase
      .from("sales_reps")
      .select(
        `
        *,
        companies!inner (name, slug),
        reviews (rating)
      `,
      )
      .ilike("companies.name", `%${query}%`)

    // Combine and deduplicate results
    const allReps = [...(data || []), ...(companyReps || [])]
    const uniqueReps = Array.from(new Map(allReps.map((rep) => [rep.id, rep])).values())
    reps = uniqueReps
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Search Results</h1>
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by rep name or company..."
              defaultValue={query}
              className="pl-10"
              name="q"
              form="search-form"
            />
            <form id="search-form" action="/search" method="get" className="hidden">
              <input type="text" name="q" />
            </form>
          </div>
        </div>

        {query && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              Found {reps.length} {reps.length === 1 ? "result" : "results"} for &quot;{query}&quot;
            </p>
          </div>
        )}

        {reps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reps.map((rep) => {
              const reviews = rep.reviews || []
              const avgRating =
                reviews.length > 0
                  ? reviews.reduce((sum: number, r: { rating: number }) => sum + r.rating, 0) / reviews.length
                  : 0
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
        ) : query ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No results found. Try a different search term.</p>
          </Card>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">Enter a search term to find sales reps</p>
          </Card>
        )}
      </main>
    </div>
  )
}
