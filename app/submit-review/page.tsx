import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { ReviewForm } from "@/components/review-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { redirect } from "next/navigation"

export default async function SubmitReviewPage({ searchParams }: { searchParams: Promise<{ rep?: string }> }) {
  const params = await searchParams
  const supabase = await createClient()

  // Check if user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch all sales reps for the dropdown
  const { data: reps } = await supabase
    .from("sales_reps")
    .select(
      `
      id,
      first_name,
      last_name,
      slug,
      title,
      companies (name)
    `,
    )
    .order("first_name")

  // If rep slug is provided, find the rep
  let selectedRep = null
  if (params.rep && reps) {
    selectedRep = reps.find((r) => r.slug === params.rep)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Write a Review</CardTitle>
              <CardDescription>Share your experience working with a sales representative</CardDescription>
            </CardHeader>
            <CardContent>
              <ReviewForm reps={reps || []} selectedRepId={selectedRep?.id} userId={user.id} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
