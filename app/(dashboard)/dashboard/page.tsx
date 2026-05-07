"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Smartphone, 
  Monitor, 
  Wifi, 
  Mail, 
  Camera, 
  ShoppingCart,
  MessageCircle,
  Phone,
  Clock,
  ChevronRight,
  Search,
  Mic,
  MicOff
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccessibility } from "@/context/accessibility-context"

const supportCategories = [
  { 
    icon: Smartphone, 
    title: "Phone Help", 
    description: "Get help with your smartphone or tablet",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    href: "#phone"
  },
  { 
    icon: Monitor, 
    title: "Computer Help", 
    description: "Assistance with laptops and desktops",
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    href: "#computer"
  },
  { 
    icon: Wifi, 
    title: "Internet Help", 
    description: "WiFi and internet connection issues",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
    href: "#internet"
  },
  { 
    icon: Mail, 
    title: "Email Help", 
    description: "Email setup and troubleshooting",
    color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
    href: "#email"
  },
  { 
    icon: Camera, 
    title: "Photo Help", 
    description: "Manage and share your photos",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    href: "#photos"
  },
  { 
    icon: ShoppingCart, 
    title: "Online Shopping", 
    description: "Safe shopping and payment help",
    color: "bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300",
    href: "#shopping"
  },
]

const quickActions = [
  { icon: MessageCircle, label: "Start Live Chat", description: "Chat with a helper now" },
  { icon: Phone, label: "Request a Call", description: "We will call you back" },
  { icon: Clock, label: "Schedule Help", description: "Book a time slot" },
]

export default function DashboardPage() {
  const { speak, settings } = useAccessibility()
  const [searchQuery, setSearchQuery] = useState("")
  const [isListening, setIsListening] = useState(false)

  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      speak("Voice search is not supported in your browser")
      return
    }

    speak("Listening for your question")
    setIsListening(true)

    const SpeechRecognition = (window as unknown as { SpeechRecognition?: typeof window.SpeechRecognition; webkitSpeechRecognition?: typeof window.SpeechRecognition }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: typeof window.SpeechRecognition }).webkitSpeechRecognition
    if (!SpeechRecognition) return

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript
      setSearchQuery(transcript)
      speak(`You said: ${transcript}`)
      setIsListening(false)
    }

    recognition.onerror = () => {
      speak("Sorry, I could not understand. Please try again.")
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="text-center py-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Welcome! How can we help you today?
        </h1>
        <p className="text-xl text-muted-foreground">
          Choose a topic below or search for your question
        </p>
      </section>

      {/* Search Bar */}
      <section className="max-w-3xl mx-auto">
        <div className="relative flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Type your question here..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => speak("Type your question or use the microphone button")}
              className="h-16 text-xl pl-14 pr-5"
              aria-label="Search for help"
            />
          </div>
          <Button
            size="lg"
            variant={isListening ? "default" : "outline"}
            className="h-16 w-16 p-0 shrink-0"
            onClick={startVoiceSearch}
            aria-label={isListening ? "Listening..." : "Voice search"}
          >
            {isListening ? (
              <Mic className="w-7 h-7 animate-pulse" />
            ) : (
              <MicOff className="w-7 h-7" />
            )}
          </Button>
          <Button size="lg" className="h-16 px-8 text-xl shrink-0">
            Search
          </Button>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Button
              key={action.label}
              variant="outline"
              size="lg"
              className="h-auto py-6 flex flex-col items-center gap-3 hover:bg-primary hover:text-primary-foreground transition-all group"
              onClick={() => speak(action.description)}
            >
              <Icon className="w-10 h-10" />
              <div className="text-center">
                <div className="text-xl font-semibold">{action.label}</div>
                <div className="text-base text-muted-foreground group-hover:text-primary-foreground/80">
                  {action.description}
                </div>
              </div>
            </Button>
          )
        })}
      </section>

      {/* Support Categories */}
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-6">
          What do you need help with?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {supportCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.title}
                className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary"
                onClick={() => speak(category.description)}
                tabIndex={0}
                role="button"
                aria-label={`${category.title}: ${category.description}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    speak(category.description)
                  }
                }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${category.color}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <ChevronRight className="w-6 h-6 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl mb-2">{category.title}</CardTitle>
                  <CardDescription className="text-lg">
                    {category.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Help Tips */}
      <section className="bg-card rounded-2xl border-2 border-border p-6 md:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Helpful Tips
        </h2>
        <ul className="space-y-4 text-lg text-muted-foreground">
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0 font-bold">1</span>
            <span>Click the <strong className="text-foreground">Voice button</strong> to ask your question by speaking</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0 font-bold">2</span>
            <span>Go to <Link href="/accessibility" className="text-primary font-semibold hover:underline">Settings</Link> to make text larger or change colors</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0 font-bold">3</span>
            <span>Add your <Link href="/emergency" className="text-primary font-semibold hover:underline">emergency contacts</Link> so we can reach someone if needed</span>
          </li>
        </ul>
      </section>
    </div>
  )
}
