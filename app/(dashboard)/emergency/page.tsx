"use client"

import { useState } from "react"
import { 
  Phone, 
  Plus, 
  Trash2, 
  User,
  Heart,
  AlertTriangle,
  Edit2,
  Check,
  X,
  MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAccessibility } from "@/context/accessibility-context"

interface EmergencyContact {
  id: string
  name: string
  relationship: string
  phone: string
  isPrimary: boolean
}

const defaultContacts: EmergencyContact[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    relationship: "Daughter",
    phone: "(555) 123-4567",
    isPrimary: true,
  },
  {
    id: "2",
    name: "Michael Johnson",
    relationship: "Son",
    phone: "(555) 987-6543",
    isPrimary: false,
  },
]

export default function EmergencyPage() {
  const { speak } = useAccessibility()
  const [contacts, setContacts] = useState<EmergencyContact[]>(defaultContacts)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null)
  const [newContact, setNewContact] = useState({
    name: "",
    relationship: "",
    phone: "",
  })

  const addContact = () => {
    if (!newContact.name.trim() || !newContact.phone.trim()) {
      speak("Please enter a name and phone number")
      return
    }

    const contact: EmergencyContact = {
      id: Date.now().toString(),
      name: newContact.name,
      relationship: newContact.relationship || "Family",
      phone: newContact.phone,
      isPrimary: contacts.length === 0,
    }

    setContacts([...contacts, contact])
    setNewContact({ name: "", relationship: "", phone: "" })
    setIsDialogOpen(false)
    speak(`Contact added: ${contact.name}`)
  }

  const deleteContact = (id: string) => {
    const contact = contacts.find((c) => c.id === id)
    setContacts(contacts.filter((c) => c.id !== id))
    speak(`Contact deleted: ${contact?.name}`)
  }

  const setPrimaryContact = (id: string) => {
    setContacts(
      contacts.map((c) => ({
        ...c,
        isPrimary: c.id === id,
      }))
    )
    const contact = contacts.find((c) => c.id === id)
    speak(`${contact?.name} is now your primary contact`)
  }

  const callContact = (contact: EmergencyContact) => {
    speak(`Calling ${contact.name}`)
    window.location.href = `tel:${contact.phone.replace(/[^0-9]/g, "")}`
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Emergency Banner */}
      <Card className="border-2 border-destructive bg-destructive/5">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-destructive rounded-2xl flex items-center justify-center shrink-0">
              <AlertTriangle className="w-10 h-10 text-destructive-foreground" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold text-destructive mb-2">
                Emergency Services
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                For life-threatening emergencies, always call 911 first
              </p>
              <a
                href="tel:911"
                className="inline-flex items-center justify-center gap-3 bg-destructive text-destructive-foreground h-16 px-8 rounded-xl text-xl font-semibold hover:bg-destructive/90 transition-all"
                onClick={() => speak("Calling 911 emergency services")}
              >
                <Phone className="w-7 h-7" />
                Call 911
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Page Header */}
      <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Emergency Contacts
          </h1>
          <p className="text-xl text-muted-foreground">
            People to contact when you need help
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="lg" 
              className="h-14 px-6 text-xl gap-3"
              onClick={() => speak("Add a new emergency contact")}
            >
              <Plus className="w-6 h-6" />
              Add Contact
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-2xl">Add Emergency Contact</DialogTitle>
              <DialogDescription className="text-lg">
                Add someone who can help you in an emergency
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="text-lg">
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  placeholder="e.g., John Smith"
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  className="h-14 text-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-relationship" className="text-lg">
                  Relationship
                </Label>
                <Select
                  value={newContact.relationship}
                  onValueChange={(value) => setNewContact({ ...newContact, relationship: value })}
                >
                  <SelectTrigger className="h-14 text-xl">
                    <SelectValue placeholder="Select relationship" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Spouse" className="text-lg py-3">Spouse</SelectItem>
                    <SelectItem value="Son" className="text-lg py-3">Son</SelectItem>
                    <SelectItem value="Daughter" className="text-lg py-3">Daughter</SelectItem>
                    <SelectItem value="Sibling" className="text-lg py-3">Sibling</SelectItem>
                    <SelectItem value="Friend" className="text-lg py-3">Friend</SelectItem>
                    <SelectItem value="Neighbor" className="text-lg py-3">Neighbor</SelectItem>
                    <SelectItem value="Caregiver" className="text-lg py-3">Caregiver</SelectItem>
                    <SelectItem value="Doctor" className="text-lg py-3">Doctor</SelectItem>
                    <SelectItem value="Other" className="text-lg py-3">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-phone" className="text-lg">
                  Phone Number
                </Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                  className="h-14 text-xl"
                />
              </div>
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
                onClick={addContact}
              >
                <Check className="w-5 h-5 mr-2" />
                Save Contact
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      {/* Contacts List */}
      {contacts.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Your Contacts ({contacts.length})
          </h2>
          
          <div className="space-y-4">
            {contacts.map((contact) => (
              <Card 
                key={contact.id} 
                className={`border-2 transition-all ${
                  contact.isPrimary ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    {/* Avatar */}
                    <div className={`
                      w-16 h-16 rounded-2xl flex items-center justify-center shrink-0
                      ${contact.isPrimary 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                      }
                    `}>
                      <User className="w-8 h-8" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 w-full">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-xl font-semibold text-foreground">
                              {contact.name}
                            </h3>
                            {contact.isPrimary && (
                              <Badge className="bg-primary text-primary-foreground gap-1">
                                <Heart className="w-3 h-3" />
                                Primary
                              </Badge>
                            )}
                          </div>
                          <p className="text-lg text-muted-foreground mt-1">
                            {contact.relationship}
                          </p>
                        </div>
                      </div>

                      {/* Phone */}
                      <p className="text-2xl font-semibold text-foreground mt-4">
                        {contact.phone}
                      </p>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3 mt-4">
                        <Button
                          size="lg"
                          className="h-14 px-6 text-lg gap-2"
                          onClick={() => callContact(contact)}
                        >
                          <Phone className="w-5 h-5" />
                          Call
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          className="h-14 px-6 text-lg gap-2"
                          onClick={() => {
                            speak(`Sending message to ${contact.name}`)
                            window.location.href = `sms:${contact.phone.replace(/[^0-9]/g, "")}`
                          }}
                        >
                          <MessageSquare className="w-5 h-5" />
                          Text
                        </Button>
                        {!contact.isPrimary && (
                          <Button
                            variant="outline"
                            size="lg"
                            className="h-14 px-6 text-lg gap-2"
                            onClick={() => setPrimaryContact(contact.id)}
                          >
                            <Heart className="w-5 h-5" />
                            Make Primary
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="lg"
                          className="h-14 px-4 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => deleteContact(contact.id)}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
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
              <User className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">
              No Contacts Added
            </h3>
            <p className="text-lg text-muted-foreground text-center mb-6">
              Add emergency contacts who can help you when needed
            </p>
            <Button 
              size="lg" 
              className="h-14 px-8 text-xl"
              onClick={() => setIsDialogOpen(true)}
            >
              <Plus className="w-6 h-6 mr-2" />
              Add Your First Contact
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Important Numbers */}
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Important Numbers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-destructive/10 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-destructive" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Police/Fire/Ambulance</h3>
                  <p className="text-2xl font-bold text-destructive">911</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">TechHelp Support</h3>
                  <p className="text-2xl font-bold text-primary">1-800-555-HELP</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
