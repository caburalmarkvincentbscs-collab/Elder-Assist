"use client"

import { AccessibilityProvider } from "@/context/accessibility-context"
import { Navigation } from "@/components/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AccessibilityProvider>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          {children}
        </main>
      </div>
    </AccessibilityProvider>
  )
}
