"use client"

import { useState } from "react"
import { 
  Bell, 
  Plus, 
  Trash2, 
  Clock,
  Calendar,
  Check,
  X,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAccessibility } from "@/context/accessibility-context"

interface Reminder {
  id: string
  title: string
  description: string
  time: string
  date: string
  enabled: boolean
  recurring: boolean
}

const defaultReminders: Reminder[] = [
  {
    id: "1",
    title: "Take medication",
    description: "Morning pills with breakfast",
    time: "08:00",
    date: "Daily",
    enabled: true,
    recurring: true,
  },
  {
    id: "2",
    title: "Video call with family",
    description: "Weekly Sunday call",
    time: "14:00",
    date: "Every Sunday",
    enabled: true,
    recurring: true,
  },
  {
    id: "3",
    title: "Doctor appointment",
    description: "Annual checkup at Dr. Smith",
    time: "10:30",
    date: "May 15, 2026",
    enabled: true,
    recurring: false,
  },
]

export default function RemindersPage() {
  const { speak } = useAccessibility()
  const [reminders, setReminders] = useState<Reminder[]>(defaultReminders)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newReminder, setNewReminder] = useState({
    title: "",
    description: "",
    time: "09:00",
    date: "",
    recurring: false,
  })

  const addReminder = () => {
    if (!newReminder.title.trim()) {
      speak("Please enter a title for the reminder")
      return
    }

    const reminder: Reminder = {
      id: Date.now().toString(),
      title: newReminder.title,
      description: newReminder.description,
      time: newReminder.time,
      date: newReminder.recurring ? "Daily" : newReminder.date || "Today",
      enabled: true,
      recurring: newReminder.recurring,
    }

    setReminders([...reminders, reminder])
    setNewReminder({ title: "", description: "", time: "09:00", date: "", recurring: false })
    setIsDialogOpen(false)
    speak(`Reminder added: ${reminder.title}`)
  }

  const deleteReminder = (id: string) => {
    const reminder = reminders.find((r) => r.id === id)
    setReminders(reminders.filter((r) => r.id !== id))
    speak(`Reminder deleted: ${reminder?.title}`)
  }

  const toggleReminder = (id: string) => {
    setReminders(
      reminders.map((r) => {
        if (r.id === id) {
          const newEnabled = !r.enabled
          speak(`${r.title} ${newEnabled ? "enabled" : "disabled"}`)
          return { ...r, enabled: newEnabled }
        }
        return r
      })
    )
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            My Reminders
          </h1>
          <p className="text-xl text-muted-foreground">
            Never forget important tasks and appointments
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="lg" 
              className="h-14 px-6 text-xl gap-3"
              onClick={() => speak("Create a new reminder")}
            >
              <Plus className="w-6 h-6" />
              Add Reminder
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-2xl">Create New Reminder</DialogTitle>
              <DialogDescription className="text-lg">
                Fill in the details for your reminder
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label htmlFor="reminder-title" className="text-lg">
                  What do you want to remember?
                </Label>
                <Input
                  id="reminder-title"
                  placeholder="e.g., Take medication"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                  className="h-14 text-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reminder-description" className="text-lg">
                  Additional details (optional)
                </Label>
                <Input
                  id="reminder-description"
                  placeholder="e.g., With breakfast"
                  value={newReminder.description}
                  onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
                  className="h-14 text-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reminder-time" className="text-lg">
                  Time
                </Label>
                <Input
                  id="reminder-time"
                  type="time"
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                  className="h-14 text-xl"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted rounded-xl">
                <Label htmlFor="reminder-recurring" className="text-lg cursor-pointer">
                  Repeat every day?
                </Label>
                <Switch
                  id="reminder-recurring"
                  checked={newReminder.recurring}
                  onCheckedChange={(checked) => setNewReminder({ ...newReminder, recurring: checked })}
                  className="scale-125"
                />
              </div>

              {!newReminder.recurring && (
                <div className="space-y-2">
                  <Label htmlFor="reminder-date" className="text-lg">
                    Date
                  </Label>
                  <Input
                    id="reminder-date"
                    type="date"
                    value={newReminder.date}
                    onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })}
                    className="h-14 text-xl"
                  />
                </div>
              )}
            </div>

            <DialogFooter className="gap-3">
              <Button
                variant="outline"
                size="lg"
                className="h-14 text-lg"
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                size="lg"
                className="h-14 text-lg"
                onClick={addReminder}
              >
                <Check className="w-5 h-5 mr-2" />
                Save Reminder
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      {/* Active Reminders */}
      {reminders.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Your Reminders ({reminders.length})
          </h2>
          
          <div className="space-y-4">
            {reminders.map((reminder) => (
              <Card 
                key={reminder.id} 
                className={`border-2 transition-all ${
                  reminder.enabled ? "border-border" : "border-border/50 opacity-60"
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`
                      w-14 h-14 rounded-xl flex items-center justify-center shrink-0
                      ${reminder.enabled 
                        ? "bg-primary/10 text-primary" 
                        : "bg-muted text-muted-foreground"
                      }
                    `}>
                      <Bell className="w-7 h-7" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">
                            {reminder.title}
                          </h3>
                          {reminder.description && (
                            <p className="text-lg text-muted-foreground mt-1">
                              {reminder.description}
                            </p>
                          )}
                        </div>
                        
                        <Switch
                          checked={reminder.enabled}
                          onCheckedChange={() => toggleReminder(reminder.id)}
                          className="scale-125"
                          aria-label={`Toggle ${reminder.title}`}
                        />
                      </div>

                      {/* Time & Date */}
                      <div className="flex flex-wrap items-center gap-3 mt-4">
                        <Badge variant="secondary" className="text-base px-4 py-1 gap-2">
                          <Clock className="w-4 h-4" />
                          {reminder.time}
                        </Badge>
                        <Badge variant="secondary" className="text-base px-4 py-1 gap-2">
                          <Calendar className="w-4 h-4" />
                          {reminder.date}
                        </Badge>
                        {reminder.recurring && (
                          <Badge className="text-base px-4 py-1 bg-primary/10 text-primary hover:bg-primary/10">
                            Repeating
                          </Badge>
                        )}
                      </div>

                      {/* Delete Button */}
                      <Button
                        variant="ghost"
                        size="lg"
                        className="mt-4 text-destructive hover:text-destructive hover:bg-destructive/10 h-12 px-4"
                        onClick={() => deleteReminder(reminder.id)}
                      >
                        <Trash2 className="w-5 h-5 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : (
        <Card className="border-2 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <Bell className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">
              No Reminders Yet
            </h3>
            <p className="text-lg text-muted-foreground text-center mb-6">
              Create your first reminder to stay organized
            </p>
            <Button 
              size="lg" 
              className="h-14 px-8 text-xl"
              onClick={() => setIsDialogOpen(true)}
            >
              <Plus className="w-6 h-6 mr-2" />
              Add Your First Reminder
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Tips */}
      <Card className="border-2 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Helpful Tip
              </h3>
              <p className="text-lg text-muted-foreground">
                To receive notifications on your phone or computer, make sure to allow notifications when prompted. 
                You can also ask a family member to help you set this up.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
