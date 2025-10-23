"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Star } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface Rep {
  id: string
  first_name: string
  last_name: string
  slug: string
  title: string
  companies: { name: string } | null
}

interface ReviewFormProps {
  reps: Rep[]
  selectedRepId?: string
  userId: string
}

export function ReviewForm({ reps, selectedRepId, userId }: ReviewFormProps) {
  const [selectedRep, setSelectedRep] = useState(selectedRepId || "")
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [title, setTitle] = useState("")
  const [reviewText, setReviewText] = useState("")
  const [pros, setPros] = useState("")
  const [cons, setCons] = useState("")
  const [wouldRecommend, setWouldRecommend] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!selectedRep) {
      setError("Please select a sales rep")
      return
    }

    if (rating === 0) {
      setError("Please select a rating")
      return
    }

    if (!title.trim() || !reviewText.trim()) {
      setError("Please fill in all required fields")
      return
    }

    setIsLoading(true)

    try {
      const supabase = createClient()

      const { error: insertError } = await supabase.from("reviews").insert({
        sales_rep_id: selectedRep,
        reviewer_id: userId,
        rating,
        title: title.trim(),
        review_text: reviewText.trim(),
        pros: pros.trim() || null,
        cons: cons.trim() || null,
        would_recommend: wouldRecommend,
      })

      if (insertError) throw insertError

      // Find the rep slug to redirect
      const rep = reps.find((r) => r.id === selectedRep)
      if (rep) {
        router.push(`/rep/${rep.slug}`)
      } else {
        router.push("/")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit review")
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Sales Rep Selection */}
      <div className="space-y-2">
        <Label htmlFor="rep">Sales Representative *</Label>
        <Select value={selectedRep} onValueChange={setSelectedRep} disabled={!!selectedRepId}>
          <SelectTrigger id="rep">
            <SelectValue placeholder="Select a sales rep" />
          </SelectTrigger>
          <SelectContent>
            {reps.map((rep) => (
              <SelectItem key={rep.id} value={rep.id}>
                {rep.first_name} {rep.last_name} - {rep.companies?.name} ({rep.title})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Rating */}
      <div className="space-y-2">
        <Label>Rating *</Label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`h-8 w-8 ${
                  star <= (hoveredRating || rating) ? "fill-primary text-primary" : "fill-muted text-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
        {rating > 0 && <p className="text-sm text-muted-foreground">{rating} out of 5 stars</p>}
      </div>

      {/* Review Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Review Title *</Label>
        <Input
          id="title"
          type="text"
          placeholder="Summarize your experience"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />
        <p className="text-xs text-muted-foreground">{title.length}/100 characters</p>
      </div>

      {/* Review Text */}
      <div className="space-y-2">
        <Label htmlFor="review">Your Review *</Label>
        <Textarea
          id="review"
          placeholder="Share your detailed experience working with this sales rep..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          rows={6}
          maxLength={2000}
          required
        />
        <p className="text-xs text-muted-foreground">{reviewText.length}/2000 characters</p>
      </div>

      {/* Pros */}
      <div className="space-y-2">
        <Label htmlFor="pros">Pros (Optional)</Label>
        <Textarea
          id="pros"
          placeholder="What did you like about working with this rep?"
          value={pros}
          onChange={(e) => setPros(e.target.value)}
          rows={3}
          maxLength={500}
        />
      </div>

      {/* Cons */}
      <div className="space-y-2">
        <Label htmlFor="cons">Cons (Optional)</Label>
        <Textarea
          id="cons"
          placeholder="What could have been better?"
          value={cons}
          onChange={(e) => setCons(e.target.value)}
          rows={3}
          maxLength={500}
        />
      </div>

      {/* Would Recommend */}
      <div className="flex items-center space-x-2">
        <Checkbox id="recommend" checked={wouldRecommend} onCheckedChange={(checked) => setWouldRecommend(!!checked)} />
        <Label htmlFor="recommend" className="text-sm font-normal cursor-pointer">
          I would recommend this sales representative
        </Label>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? "Submitting..." : "Submit Review"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
