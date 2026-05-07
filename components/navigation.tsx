"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Home, 
  Settings, 
  Bell, 
  Phone, 
  MessageSquare, 
  Menu, 
  X,
  LogOut,
  User
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAccessibility } from "@/context/accessibility-context"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home, description: "Go to main dashboard" },
  { href: "/accessibility", label: "Settings", icon: Settings, description: "Adjust display settings" },
  { href: "/reminders", label: "Reminders", icon: Bell, description: "View your reminders" },
  { href: "/emergency", label: "Emergency", icon: Phone, description: "Emergency contacts" },
  { href: "/feedback", label: "Feedback", icon: MessageSquare, description: "Send us feedback" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { speak, settings } = useAccessibility()

  const handleNavClick = (label: string, description: string) => {
    speak(description)
    setIsOpen(false)
  }

  return (
    <nav className="bg-card border-b-2 border-border sticky top-0 z-50" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            href="/dashboard" 
            className="flex items-center gap-3 text-primary font-bold text-xl"
            onClick={() => speak("TechHelp Senior - Home")}
          >
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-primary-foreground text-2xl font-bold">T</span>
            </div>
            <span className="hidden sm:block">TechHelp Senior</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.label, item.description)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-3 rounded-xl text-lg font-medium transition-all",
                    "hover:bg-primary/10 focus:bg-primary/10 focus:outline-none focus:ring-4 focus:ring-primary/30",
                    isActive 
                      ? "bg-primary text-primary-foreground" 
                      : "text-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* User Menu & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link 
              href="/"
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground rounded-xl hover:bg-muted transition-all"
              onClick={() => speak("Sign out")}
            >
              <LogOut className="w-5 h-5" />
              <span className="text-lg">Sign Out</span>
            </Link>
            
            {/* Mobile menu button */}
            <Button
              variant="outline"
              size="lg"
              className="lg:hidden h-14 w-14 p-0"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div 
          id="mobile-menu" 
          className="lg:hidden border-t border-border bg-card"
          role="menu"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.label, item.description)}
                  className={cn(
                    "flex items-center gap-4 px-6 py-5 rounded-xl text-xl font-medium transition-all",
                    "focus:outline-none focus:ring-4 focus:ring-primary/30",
                    isActive 
                      ? "bg-primary text-primary-foreground" 
                      : "text-foreground hover:bg-muted"
                  )}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="w-8 h-8" aria-hidden="true" />
                  <div>
                    <div>{item.label}</div>
                    <div className={cn(
                      "text-base",
                      isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                    )}>
                      {item.description}
                    </div>
                  </div>
                </Link>
              )
            })}
            <Link
              href="/"
              onClick={() => { speak("Sign out"); setIsOpen(false) }}
              className="flex items-center gap-4 px-6 py-5 rounded-xl text-xl font-medium text-destructive hover:bg-destructive/10 transition-all"
              role="menuitem"
            >
              <LogOut className="w-8 h-8" />
              <span>Sign Out</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
