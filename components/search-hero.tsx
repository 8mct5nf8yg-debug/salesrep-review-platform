"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function SearchHero() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <section className="relative pt-32 pb-24 px-4 overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto max-w-5xl text-center relative z-10">
        <div className="inline-block mb-6 px-6 py-2 rounded-full glass-card">
          <span className="text-sm font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            ✨ Trusted by 10,000+ B2B buyers
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8 text-balance leading-tight">
          Find the Best{" "}
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Tech Sales Reps
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-3xl mx-auto leading-relaxed">
          Read authentic reviews from buyers who've worked with sales representatives at top SaaS companies
        </p>

        <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl mx-auto mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by rep name or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-14 h-16 text-lg rounded-3xl glass-input border-2 focus:border-primary/50 shadow-xl"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="h-16 px-10 rounded-3xl bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg font-semibold"
          >
            Search
          </Button>
        </form>

        <div className="flex flex-wrap justify-center items-center gap-4">
          <span className="text-sm text-muted-foreground font-medium">Popular searches:</span>
          {["Salesforce", "HubSpot", "Gong", "Snowflake"].map((company) => (
            <Button
              key={company}
              variant="outline"
              size="sm"
              className="rounded-full backdrop-blur-2xl bg-card/40 border border-white/30 hover:bg-card/60 hover:border-primary/40 hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href={`/search?q=${company}`}>{company}</a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
