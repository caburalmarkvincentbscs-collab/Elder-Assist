"use client"

import { useState } from "react"
import { 
  MessageSquare, 
  Star,
  ThumbsUp,
  ThumbsDown,
  Send,
  CheckCircle,
  Smile,
  Meh,
  Frown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useAccessibility } from "@/context/accessibility-context"

type FeedbackType = "positive" | "neutral" | "negative" | null
type Rating = 1 | 2 | 3 | 4 | 5 | null

export default function FeedbackPage() {
  const { speak } = useAccessibility()
  const [feedbackType, setFeedbackType] = useState<FeedbackType>(null)
  const [rating, setRating] = useState<Rating>(null)
  const [message, setMessage] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!feedbackType) {
      speak("Please select how your experience was")
      return
    }

    setIsSubmitting(true)
    speak("Submitting your feedback. Thank you for sharing.")
    
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitted(true)
    speak("Your feedback has been submitted successfully. Thank you!")
  }

  const resetForm = () => {
    setFeedbackType(null)
    setRating(null)
    setMessage("")
    setIsSubmitted(false)
    speak("Form cleared. You can submit new feedback.")
  }

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-12">
        <Card className="border-2 text-center">
          <CardContent className="py-16">
            <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-accent-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Thank You!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
              Your feedback has been received. We appreciate you taking the time to help us improve.
            </p>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-xl"
              onClick={resetForm}
            >
              Submit More Feedback
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Page Header */}
      <section className="text-center py-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Share Your Feedback
        </h1>
        <p className="text-xl text-muted-foreground">
          Help us improve by telling us about your experience
        </p>
      </section>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Experience Type */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">How was your experience?</CardTitle>
            <CardDescription className="text-lg">
              Select the option that best describes your experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => {
                  setFeedbackType("positive")
                  speak("Great experience selected")
                }}
                className={`
                  flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all
                  ${feedbackType === "positive" 
                    ? "border-green-500 bg-green-50 dark:bg-green-950" 
                    : "border-border hover:border-green-500/50"
                  }
                `}
              >
                <div className={`
                  w-20 h-20 rounded-full flex items-center justify-center
                  ${feedbackType === "positive" 
                    ? "bg-green-500 text-white" 
                    : "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                  }
                `}>
                  <Smile className="w-10 h-10" />
                </div>
                <span className="text-xl font-medium">Great</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFeedbackType("neutral")
                  speak("Okay experience selected")
                }}
                className={`
                  flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all
                  ${feedbackType === "neutral" 
                    ? "border-amber-500 bg-amber-50 dark:bg-amber-950" 
                    : "border-border hover:border-amber-500/50"
                  }
                `}
              >
                <div className={`
                  w-20 h-20 rounded-full flex items-center justify-center
                  ${feedbackType === "neutral" 
                    ? "bg-amber-500 text-white" 
                    : "bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300"
                  }
                `}>
                  <Meh className="w-10 h-10" />
                </div>
                <span className="text-xl font-medium">Okay</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFeedbackType("negative")
                  speak("Needs improvement selected")
                }}
                className={`
                  flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all
                  ${feedbackType === "negative" 
                    ? "border-red-500 bg-red-50 dark:bg-red-950" 
                    : "border-border hover:border-red-500/50"
                  }
                `}
              >
                <div className={`
                  w-20 h-20 rounded-full flex items-center justify-center
                  ${feedbackType === "negative" 
                    ? "bg-red-500 text-white" 
                    : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                  }
                `}>
                  <Frown className="w-10 h-10" />
                </div>
                <span className="text-xl font-medium">Needs Work</span>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Star Rating */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">Rate your experience</CardTitle>
            <CardDescription className="text-lg">
              Tap the stars to give a rating (optional)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center gap-3">
              {([1, 2, 3, 4, 5] as const).map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => {
                    setRating(star)
                    speak(`${star} star${star > 1 ? "s" : ""} selected`)
                  }}
                  className="p-2 transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/30 rounded-lg"
                  aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                >
                  <Star 
                    className={`w-12 h-12 ${
                      rating && star <= rating 
                        ? "fill-amber-400 text-amber-400" 
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating && (
              <p className="text-center text-xl text-muted-foreground mt-4">
                You selected {rating} star{rating > 1 ? "s" : ""}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Written Feedback */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">Tell us more</CardTitle>
            <CardDescription className="text-lg">
              Share any additional thoughts or suggestions (optional)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="What did you like? What could be better? Your feedback helps us improve..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onFocus={() => speak("Type your feedback here")}
              className="min-h-[150px] text-xl p-5"
              aria-label="Your feedback message"
            />
            <p className="text-muted-foreground mt-3 text-lg">
              {message.length} characters
            </p>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            type="submit"
            size="lg"
            className="h-16 px-10 text-xl gap-3"
            disabled={!feedbackType || isSubmitting}
          >
            {isSubmitting ? (
              <>Submitting...</>
            ) : (
              <>
                <Send className="w-6 h-6" />
                Submit Feedback
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-16 px-10 text-xl"
            onClick={resetForm}
          >
            Clear Form
          </Button>
        </div>
      </form>

      {/* Help Text */}
      <Card className="border-2 bg-muted/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <MessageSquare className="w-8 h-8 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Need immediate help?
              </h3>
              <p className="text-lg text-muted-foreground">
                If you need help right now, please go back to the{" "}
                <a href="/dashboard" className="text-primary font-semibold hover:underline">
                  Home page
                </a>
                {" "}and click &quot;Start Live Chat&quot; or call us at{" "}
                <a href="tel:1-800-555-HELP" className="text-primary font-semibold hover:underline">
                  1-800-555-HELP
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
