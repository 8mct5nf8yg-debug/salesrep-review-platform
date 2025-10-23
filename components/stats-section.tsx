import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Star, Building2 } from "lucide-react"

export async function StatsSection() {
  const supabase = await createClient()

  const [{ count: repCount }, { count: reviewCount }, { count: companyCount }] = await Promise.all([
    supabase.from("sales_reps").select("*", { count: "exact", head: true }),
    supabase.from("reviews").select("*", { count: "exact", head: true }),
    supabase.from("companies").select("*", { count: "exact", head: true }),
  ])

  const stats = [
    {
      icon: Users,
      label: "Sales Reps",
      value: repCount || 0,
    },
    {
      icon: Star,
      label: "Reviews",
      value: reviewCount || 0,
    },
    {
      icon: Building2,
      label: "Companies",
      value: companyCount || 0,
    },
  ]

  return (
    <section className="py-12 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
