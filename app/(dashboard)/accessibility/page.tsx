"use client"

import { 
  Sun, 
  Moon, 
  Eye, 
  Type, 
  Volume2, 
  VolumeX,
  Minus,
  Plus,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useAccessibility } from "@/context/accessibility-context"

export default function AccessibilityPage() {
  const { settings, updateSettings, speak } = useAccessibility()

  const fontSizeOptions = [
    { value: "normal", label: "Normal", sample: "Aa", size: "text-lg" },
    { value: "large", label: "Large", sample: "Aa", size: "text-xl" },
    { value: "extra-large", label: "Extra Large", sample: "Aa", size: "text-2xl" },
  ] as const

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <section className="text-center py-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Display Settings
        </h1>
        <p className="text-xl text-muted-foreground">
          Customize how the website looks and sounds
        </p>
      </section>

      {/* Font Size */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              <Type className="w-7 h-7 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Text Size</CardTitle>
              <CardDescription className="text-lg">
                Make text bigger or smaller
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={settings.fontSize}
            onValueChange={(value: "normal" | "large" | "extra-large") => {
              updateSettings({ fontSize: value })
              speak(`Text size changed to ${value}`)
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {fontSizeOptions.map((option) => (
              <Label
                key={option.value}
                htmlFor={option.value}
                className={`
                  flex flex-col items-center gap-3 p-6 rounded-xl border-2 cursor-pointer transition-all
                  ${settings.fontSize === option.value 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-primary/50"
                  }
                `}
              >
                <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                <span className={`${option.size} font-bold`}>{option.sample}</span>
                <span className="text-lg font-medium">{option.label}</span>
                {settings.fontSize === option.value && (
                  <span className="text-sm text-primary font-medium">Selected</span>
                )}
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Color Mode */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              {settings.darkMode ? <Moon className="w-7 h-7 text-primary" /> : <Sun className="w-7 h-7 text-primary" />}
            </div>
            <div>
              <CardTitle className="text-2xl">Color Mode</CardTitle>
              <CardDescription className="text-lg">
                Choose light or dark colors
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => {
                updateSettings({ darkMode: false })
                speak("Light mode enabled. Bright background with dark text.")
              }}
              className={`
                flex items-center gap-4 p-6 rounded-xl border-2 transition-all
                ${!settings.darkMode 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/50"
                }
              `}
            >
              <div className="w-16 h-16 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center">
                <Sun className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="text-xl font-semibold">Light Mode</div>
                <div className="text-muted-foreground">White background</div>
              </div>
            </button>

            <button
              onClick={() => {
                updateSettings({ darkMode: true })
                speak("Dark mode enabled. Dark background with light text.")
              }}
              className={`
                flex items-center gap-4 p-6 rounded-xl border-2 transition-all
                ${settings.darkMode 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/50"
                }
              `}
            >
              <div className="w-16 h-16 bg-gray-900 border-2 border-gray-700 rounded-xl flex items-center justify-center">
                <Moon className="w-8 h-8 text-blue-300" />
              </div>
              <div className="text-left">
                <div className="text-xl font-semibold">Dark Mode</div>
                <div className="text-muted-foreground">Dark background</div>
              </div>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* High Contrast */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              <Eye className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl">High Contrast</CardTitle>
              <CardDescription className="text-lg">
                Stronger colors for better visibility
              </CardDescription>
            </div>
            <Switch
              checked={settings.highContrast}
              onCheckedChange={(checked) => {
                updateSettings({ highContrast: checked })
                speak(checked ? "High contrast enabled" : "High contrast disabled")
              }}
              className="scale-150"
              aria-label="Toggle high contrast mode"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className={`
            p-6 rounded-xl border-2 transition-all
            ${settings.highContrast 
              ? "bg-black text-white border-white" 
              : "bg-muted text-foreground border-border"
            }
          `}>
            <p className="text-lg">
              {settings.highContrast 
                ? "High contrast is ON. Colors are bolder and easier to see."
                : "This is how text looks normally. Turn on high contrast if you need bolder colors."
              }
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Voice Assistance */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              {settings.voiceEnabled ? (
                <Volume2 className="w-7 h-7 text-primary" />
              ) : (
                <VolumeX className="w-7 h-7 text-primary" />
              )}
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl">Voice Assistance</CardTitle>
              <CardDescription className="text-lg">
                The website will read text out loud
              </CardDescription>
            </div>
            <Switch
              checked={settings.voiceEnabled}
              onCheckedChange={(checked) => {
                updateSettings({ voiceEnabled: checked })
                if (checked) {
                  // Small delay to ensure the setting is applied before speaking
                  setTimeout(() => {
                    speak("Voice assistance is now enabled. I will read important information for you.")
                  }, 100)
                }
              }}
              className="scale-150"
              aria-label="Toggle voice assistance"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            size="lg"
            className="w-full h-16 text-xl"
            onClick={() => speak("This is a test of the voice assistance feature. If you can hear this, it is working correctly.")}
            disabled={!settings.voiceEnabled}
          >
            <Volume2 className="w-6 h-6 mr-3" />
            Test Voice
          </Button>
        </CardContent>
      </Card>

      {/* Reduce Motion */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl">Reduce Motion</CardTitle>
              <CardDescription className="text-lg">
                Turn off animations and moving elements
              </CardDescription>
            </div>
            <Switch
              checked={settings.reduceMotion}
              onCheckedChange={(checked) => {
                updateSettings({ reduceMotion: checked })
                speak(checked ? "Animations disabled" : "Animations enabled")
              }}
              className="scale-150"
              aria-label="Toggle reduced motion"
            />
          </div>
        </CardHeader>
      </Card>

      {/* Reset Settings */}
      <div className="flex justify-center pt-4">
        <Button
          variant="outline"
          size="lg"
          className="h-14 px-8 text-lg"
          onClick={() => {
            updateSettings({
              fontSize: "large",
              highContrast: false,
              reduceMotion: false,
              voiceEnabled: false,
              darkMode: false,
            })
            speak("All settings have been reset to default")
          }}
        >
          Reset All Settings
        </Button>
      </div>
    </div>
  )
}
