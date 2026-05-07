"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, User, Lock, HelpCircle, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Login form state
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")

  // Register form state
  const [registerName, setRegisterName] = useState("")
  const [registerEmail, setRegisterEmail] = useState("")
  const [registerPassword, setRegisterPassword] = useState("")
  const [registerPhone, setRegisterPhone] = useState("")

  const speak = (text: string) => {
    if (voiceEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.85
      utterance.pitch = 1
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    speak("Signing you in. Please wait.")
    
    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1500))
    speak("Welcome! You are now signed in.")
    router.push("/dashboard")
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    speak("Creating your account. Please wait.")
    
    // Simulate registration
    await new Promise((resolve) => setTimeout(resolve, 1500))
    speak("Account created successfully! Welcome to TechHelp Senior.")
    router.push("/dashboard")
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b-2 border-border p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-primary-foreground text-3xl font-bold">T</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">TechHelp Senior</h1>
              <p className="text-muted-foreground">Friendly Technical Support</p>
            </div>
          </div>
          
          {/* Voice Toggle */}
          <Button
            variant={voiceEnabled ? "default" : "outline"}
            size="lg"
            onClick={() => {
              setVoiceEnabled(!voiceEnabled)
              if (!voiceEnabled) {
                speak("Voice assistance is now enabled. I will read out important information for you.")
              }
            }}
            className="h-14 px-6 gap-3"
            aria-label={voiceEnabled ? "Disable voice assistance" : "Enable voice assistance"}
          >
            {voiceEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            <span className="hidden sm:inline">Voice {voiceEnabled ? "On" : "Off"}</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-xl shadow-xl border-2">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl md:text-4xl text-foreground">
              Welcome
            </CardTitle>
            <CardDescription className="text-lg md:text-xl text-muted-foreground mt-2">
              Sign in to get help with your technology questions
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-6">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 h-16 mb-8">
                <TabsTrigger 
                  value="login" 
                  className="text-xl h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  onClick={() => speak("Sign in tab selected")}
                >
                  Sign In
                </TabsTrigger>
                <TabsTrigger 
                  value="register" 
                  className="text-xl h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  onClick={() => speak("Create account tab selected")}
                >
                  Create Account
                </TabsTrigger>
              </TabsList>

              {/* Login Form */}
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="login-email" className="text-lg flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Email Address
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      onFocus={() => speak("Enter your email address")}
                      className="h-16 text-xl px-5"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="login-password" className="text-lg flex items-center gap-2">
                      <Lock className="w-5 h-5 text-primary" />
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        onFocus={() => speak("Enter your password")}
                        className="h-16 text-xl px-5 pr-16"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="lg"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 p-0"
                        onClick={() => {
                          setShowPassword(!showPassword)
                          speak(showPassword ? "Password hidden" : "Password visible")
                        }}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                      </Button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-16 text-xl font-semibold mt-8"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing In..." : "Sign In"}
                  </Button>

                  <Button
                    type="button"
                    variant="link"
                    className="w-full text-lg text-primary"
                    onClick={() => speak("Password recovery help. Please contact support for assistance.")}
                  >
                    <HelpCircle className="w-5 h-5 mr-2" />
                    Forgot your password? Get help
                  </Button>
                </form>
              </TabsContent>

              {/* Register Form */}
              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="register-name" className="text-lg">
                      Full Name
                    </Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="John Smith"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      onFocus={() => speak("Enter your full name")}
                      className="h-16 text-xl px-5"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="text-lg">
                      Email Address
                    </Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      onFocus={() => speak("Enter your email address")}
                      className="h-16 text-xl px-5"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-phone" className="text-lg">
                      Phone Number
                    </Label>
                    <Input
                      id="register-phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      onFocus={() => speak("Enter your phone number")}
                      className="h-16 text-xl px-5"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-lg">
                      Create Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        onFocus={() => speak("Create a password for your account")}
                        className="h-16 text-xl px-5 pr-16"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="lg"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 p-0"
                        onClick={() => {
                          setShowPassword(!showPassword)
                          speak(showPassword ? "Password hidden" : "Password visible")
                        }}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                      </Button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-16 text-xl font-semibold mt-6"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Help Footer */}
      <footer className="bg-card border-t-2 border-border p-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-muted-foreground mb-4">
            Need help signing in? Call us at{" "}
            <a 
              href="tel:1-800-555-HELP" 
              className="text-primary font-semibold hover:underline"
              onClick={() => speak("Call 1-800-555-HELP for assistance")}
            >
              1-800-555-HELP
            </a>
          </p>
          <p className="text-muted-foreground">
            Our friendly support team is available Monday-Friday, 8am-8pm
          </p>
        </div>
      </footer>
    </main>
  )
}
