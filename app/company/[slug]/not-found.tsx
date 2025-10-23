import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-12 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">404</h1>
            <p className="text-lg text-muted-foreground mb-6">Company not found</p>
            <Button asChild>
              <Link href="/companies">Browse Companies</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
