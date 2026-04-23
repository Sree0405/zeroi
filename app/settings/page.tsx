"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Palette,
  Globe,
  LogOut,
  ChevronRight,
  Camera,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard } from "@/components/glass-card"
import { PageTransition } from "@/components/page-transition"
import { cn } from "@/lib/utils"

type SettingsTab = "profile" | "notifications" | "privacy" | "billing" | "appearance" | "language"

interface SettingsSection {
  id: SettingsTab
  label: string
  icon: React.ReactNode
  description: string
}

const settingsSections: SettingsSection[] = [
  {
    id: "profile",
    label: "Profile",
    icon: <User className="h-5 w-5" />,
    description: "Manage your personal information"
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <Bell className="h-5 w-5" />,
    description: "Configure how you receive updates"
  },
  {
    id: "privacy",
    label: "Privacy & Security",
    icon: <Shield className="h-5 w-5" />,
    description: "Control your privacy settings"
  },
  {
    id: "billing",
    label: "Billing",
    icon: <CreditCard className="h-5 w-5" />,
    description: "Manage subscription and payments"
  },
  {
    id: "appearance",
    label: "Appearance",
    icon: <Palette className="h-5 w-5" />,
    description: "Customize how ZEROI looks"
  },
  {
    id: "language",
    label: "Language & Region",
    icon: <Globe className="h-5 w-5" />,
    description: "Set your language preferences"
  }
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")
  const [isSaving, setIsSaving] = useState(false)
  const [showSaved, setShowSaved] = useState(false)

  // Profile state
  const [profile, setProfile] = useState({
    displayName: "Alex Thompson",
    email: "alex@example.com",
    username: "alexthompson",
    bio: "Full-stack developer passionate about building great products.",
    location: "San Francisco, CA",
    website: "https://alexthompson.dev"
  })

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailMessages: true,
    emailConnections: true,
    emailMarketing: false,
    pushMessages: true,
    pushConnections: true,
    pushReminders: true
  })

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisibility: "public",
    showOnlineStatus: true,
    allowMessagesFromAnyone: false,
    twoFactorAuth: true
  })

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-white/10">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" />
                  <AvatarFallback className="bg-primary/20 text-primary text-2xl">
                    AT
                  </AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 p-2 bg-primary rounded-full text-primary-foreground hover:bg-primary/90 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Profile Photo</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  JPG, PNG or GIF. Max size 2MB.
                </p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={profile.displayName}
                  onChange={(e) => setProfile(p => ({ ...p, displayName: e.target.value }))}
                  className="bg-background/50 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={profile.username}
                  onChange={(e) => setProfile(p => ({ ...p, username: e.target.value }))}
                  className="bg-background/50 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))}
                  className="bg-background/50 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={profile.location}
                  onChange={(e) => setProfile(p => ({ ...p, location: e.target.value }))}
                  className="bg-background/50 border-white/10"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile(p => ({ ...p, bio: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 bg-background/50 border border-white/10 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={profile.website}
                  onChange={(e) => setProfile(p => ({ ...p, website: e.target.value }))}
                  className="bg-background/50 border-white/10"
                />
              </div>
            </div>
          </div>
        )

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Email Notifications</h3>
              <div className="space-y-4">
                {[
                  { key: "emailMessages", label: "New messages", description: "Get notified when someone sends you a message" },
                  { key: "emailConnections", label: "Connection requests", description: "Get notified about new connection requests" },
                  { key: "emailMarketing", label: "Marketing emails", description: "Receive updates about new features and tips" }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>
                    </div>
                    <Switch
                      checked={notifications[item.key as keyof typeof notifications]}
                      onCheckedChange={(checked) =>
                        setNotifications(n => ({ ...n, [item.key]: checked }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Push Notifications</h3>
              <div className="space-y-4">
                {[
                  { key: "pushMessages", label: "Messages", description: "Real-time message notifications" },
                  { key: "pushConnections", label: "Connections", description: "Connection activity notifications" },
                  { key: "pushReminders", label: "Reminders", description: "Meeting and task reminders" }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>
                    </div>
                    <Switch
                      checked={notifications[item.key as keyof typeof notifications]}
                      onCheckedChange={(checked) =>
                        setNotifications(n => ({ ...n, [item.key]: checked }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "privacy":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Profile Visibility</h3>
              <div className="space-y-3">
                {["public", "connections", "private"].map((visibility) => (
                  <button
                    key={visibility}
                    onClick={() => setPrivacy(p => ({ ...p, profileVisibility: visibility }))}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-xl border transition-colors",
                      privacy.profileVisibility === visibility
                        ? "bg-primary/10 border-primary/50"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    )}
                  >
                    <div className="text-left">
                      <p className="font-medium text-foreground capitalize">{visibility}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {visibility === "public" && "Anyone can view your profile"}
                        {visibility === "connections" && "Only your connections can view"}
                        {visibility === "private" && "Only you can view your profile"}
                      </p>
                    </div>
                    {privacy.profileVisibility === visibility && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Security</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-foreground">Show online status</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Let others see when you&apos;re active
                    </p>
                  </div>
                  <Switch
                    checked={privacy.showOnlineStatus}
                    onCheckedChange={(checked) =>
                      setPrivacy(p => ({ ...p, showOnlineStatus: checked }))
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-foreground">Allow messages from anyone</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Receive messages from non-connections
                    </p>
                  </div>
                  <Switch
                    checked={privacy.allowMessagesFromAnyone}
                    onCheckedChange={(checked) =>
                      setPrivacy(p => ({ ...p, allowMessagesFromAnyone: checked }))
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-foreground">Two-factor authentication</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Add an extra layer of security
                    </p>
                  </div>
                  <Switch
                    checked={privacy.twoFactorAuth}
                    onCheckedChange={(checked) =>
                      setPrivacy(p => ({ ...p, twoFactorAuth: checked }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case "billing":
        return (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2 py-0.5 bg-primary/30 rounded text-xs font-medium text-primary">
                    PRO
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-2">Pro Plan</h3>
                  <p className="text-muted-foreground mt-1">$29/month, billed monthly</p>
                </div>
                <Button variant="outline" className="border-white/10">
                  Change Plan
                </Button>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-sm text-muted-foreground">
                  Your next billing date is <span className="text-foreground font-medium">May 1, 2026</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Payment Method</h3>
              <div className="p-4 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Visa ending in 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/28</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Billing History</h3>
              <div className="space-y-2">
                {[
                  { date: "Apr 1, 2026", amount: "$29.00", status: "Paid" },
                  { date: "Mar 1, 2026", amount: "$29.00", status: "Paid" },
                  { date: "Feb 1, 2026", amount: "$29.00", status: "Paid" }
                ].map((invoice, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">{invoice.date}</span>
                      <span className="text-sm font-medium text-foreground">{invoice.amount}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-green-500 font-medium">{invoice.status}</span>
                      <Button variant="ghost" size="sm" className="text-muted-foreground text-xs">
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Theme</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: "dark", label: "Dark", color: "bg-zinc-900" },
                  { id: "light", label: "Light", color: "bg-white" },
                  { id: "system", label: "System", color: "bg-gradient-to-r from-zinc-900 to-white" }
                ].map((theme) => (
                  <button
                    key={theme.id}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group"
                  >
                    <div className={cn("w-full h-20 rounded-lg mb-3", theme.color)} />
                    <p className="text-sm font-medium text-foreground">{theme.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Accent Color</h3>
              <div className="flex items-center gap-3">
                {[
                  "bg-blue-500",
                  "bg-violet-500",
                  "bg-pink-500",
                  "bg-emerald-500",
                  "bg-amber-500",
                  "bg-rose-500"
                ].map((color, i) => (
                  <button
                    key={i}
                    className={cn(
                      "w-10 h-10 rounded-full transition-transform hover:scale-110",
                      color,
                      i === 0 && "ring-2 ring-offset-2 ring-offset-background ring-white"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        )

      case "language":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Language</h3>
              <div className="space-y-2">
                {[
                  { code: "en", label: "English (US)", flag: "🇺🇸" },
                  { code: "es", label: "Español", flag: "🇪🇸" },
                  { code: "fr", label: "Français", flag: "🇫🇷" },
                  { code: "de", label: "Deutsch", flag: "🇩🇪" },
                  { code: "ja", label: "日本語", flag: "🇯🇵" }
                ].map((lang) => (
                  <button
                    key={lang.code}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-xl border transition-colors",
                      lang.code === "en"
                        ? "bg-primary/10 border-primary/50"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <span className="font-medium text-foreground">{lang.label}</span>
                    </div>
                    {lang.code === "en" && <Check className="h-5 w-5 text-primary" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Timezone</h3>
              <div className="p-4 rounded-xl bg-white/5">
                <p className="text-sm text-muted-foreground mb-2">Current timezone</p>
                <p className="font-medium text-foreground">Pacific Time (PT) - UTC-8</p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <GlassCard className="p-2">
              <nav className="space-y-1">
                {settingsSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveTab(section.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors",
                      activeTab === section.id
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    )}
                  >
                    {section.icon}
                    <span className="font-medium">{section.label}</span>
                  </button>
                ))}
                <div className="pt-4 mt-4 border-t border-white/10">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-red-500 hover:bg-red-500/10 transition-colors">
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Log Out</span>
                  </button>
                </div>
              </nav>
            </GlassCard>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    {settingsSections.find(s => s.id === activeTab)?.label}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {settingsSections.find(s => s.id === activeTab)?.description}
                  </p>
                </div>
              </div>

              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {renderTabContent()}
              </motion.div>

              {/* Save Button */}
              <div className="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-white/10">
                {showSaved && (
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-1 text-sm text-green-500"
                  >
                    <Check className="h-4 w-4" />
                    Saved successfully
                  </motion.span>
                )}
                <Button variant="outline" className="border-white/10">
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-primary hover:bg-primary/90"
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
