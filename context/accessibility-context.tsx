"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface AccessibilitySettings {
  fontSize: "normal" | "large" | "extra-large"
  highContrast: boolean
  reduceMotion: boolean
  voiceEnabled: boolean
  darkMode: boolean
}

interface AccessibilityContextType {
  settings: AccessibilitySettings
  updateSettings: (settings: Partial<AccessibilitySettings>) => void
  speak: (text: string) => void
}

const defaultSettings: AccessibilitySettings = {
  fontSize: "large",
  highContrast: false,
  reduceMotion: false,
  voiceEnabled: false,
  darkMode: false,
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings)

  useEffect(() => {
    // Load settings from localStorage
    const saved = localStorage.getItem("accessibility-settings")
    if (saved) {
      try {
        setSettings(JSON.parse(saved))
      } catch {
        // Use default settings if parsing fails
      }
    }
  }, [])

  useEffect(() => {
    // Save settings to localStorage
    localStorage.setItem("accessibility-settings", JSON.stringify(settings))

    // Apply font size to document
    const root = document.documentElement
    switch (settings.fontSize) {
      case "normal":
        root.style.fontSize = "16px"
        break
      case "large":
        root.style.fontSize = "20px"
        break
      case "extra-large":
        root.style.fontSize = "24px"
        break
    }

    // Apply high contrast
    if (settings.highContrast) {
      root.classList.add("high-contrast")
    } else {
      root.classList.remove("high-contrast")
    }

    // Apply dark mode
    if (settings.darkMode) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }

    // Apply reduce motion
    if (settings.reduceMotion) {
      root.style.setProperty("--animation-duration", "0s")
    } else {
      root.style.removeProperty("--animation-duration")
    }
  }, [settings])

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  const speak = (text: string) => {
    if (settings.voiceEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.85
      utterance.pitch = 1
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <AccessibilityContext.Provider value={{ settings, updateSettings, speak }}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider")
  }
  return context
}
