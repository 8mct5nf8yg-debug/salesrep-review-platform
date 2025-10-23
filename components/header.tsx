import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Link from "next/link"

export async function Header() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="glass-nav rounded-3xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
            <Star className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            RepReview
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/browse"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors relative group"
          >
            Browse Reps
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/companies"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors relative group"
          >
            Companies
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
          </Link>
          {user && (
            <Link
              href="/submit-review"
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors relative group"
            >
              Write Review
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground hidden sm:inline">{user.email}</span>
              <form action="/auth/logout" method="post">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full backdrop-blur-xl bg-white/50 border-white/30 hover:bg-white/70"
                >
                  Logout
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="rounded-full" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button
                size="sm"
                className="rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link href="/auth/sign-up">Sign up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
