"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  Bell,
  MessageSquare,
  UserPlus,
  Heart,
  Star,
  Check,
  CheckCheck,
  Trash2,
  Settings
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard } from "@/components/glass-card"
import { EmptyState } from "@/components/empty-state"
import { PageTransition } from "@/components/page-transition"
import { api } from "@/lib/api"
import type { Notification } from "@/types"
import { cn } from "@/lib/utils"

type NotificationFilter = "all" | "unread" | "messages" | "connections"

const filterOptions: { id: NotificationFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "messages", label: "Messages" },
  { id: "connections", label: "Connections" }
]

const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "message":
      return <MessageSquare className="h-4 w-4" />
    case "connection_request":
    case "connection_accepted":
      return <UserPlus className="h-4 w-4" />
    case "like":
      return <Heart className="h-4 w-4" />
    case "mention":
      return <Star className="h-4 w-4" />
    default:
      return <Bell className="h-4 w-4" />
  }
}

const getNotificationColor = (type: Notification["type"]) => {
  switch (type) {
    case "message":
      return "bg-blue-500/20 text-blue-500"
    case "connection_request":
    case "connection_accepted":
      return "bg-emerald-500/20 text-emerald-500"
    case "like":
      return "bg-pink-500/20 text-pink-500"
    case "mention":
      return "bg-amber-500/20 text-amber-500"
    default:
      return "bg-primary/20 text-primary"
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [filter, setFilter] = useState<NotificationFilter>("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadNotifications()
  }, [])

  const loadNotifications = async () => {
    setIsLoading(true)
    const data = await api.notifications.list()
    setNotifications(data)
    setIsLoading(false)
  }

  const handleMarkAsRead = async (id: string) => {
    await api.notifications.markAsRead(id)
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const handleMarkAllAsRead = async () => {
    await api.notifications.markAllAsRead()
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const filteredNotifications = notifications.filter(notification => {
    if (filter === "all") return true
    if (filter === "unread") return !notification.read
    if (filter === "messages") return notification.type === "message"
    if (filter === "connections") return notification.type.includes("connection")
    return true
  })

  const unreadCount = notifications.filter(n => !n.read).length

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString([], { month: "short", day: "numeric" })
  }

  const groupNotificationsByDate = (notifications: Notification[]) => {
    const today: Notification[] = []
    const yesterday: Notification[] = []
    const thisWeek: Notification[] = []
    const older: Notification[] = []

    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000)
    const weekStart = new Date(todayStart.getTime() - 7 * 24 * 60 * 60 * 1000)

    notifications.forEach(notification => {
      const date = new Date(notification.createdAt)
      if (date >= todayStart) {
        today.push(notification)
      } else if (date >= yesterdayStart) {
        yesterday.push(notification)
      } else if (date >= weekStart) {
        thisWeek.push(notification)
      } else {
        older.push(notification)
      }
    })

    return { today, yesterday, thisWeek, older }
  }

  const groupedNotifications = groupNotificationsByDate(filteredNotifications)

  const renderNotificationGroup = (title: string, items: Notification[]) => {
    if (items.length === 0) return null

    return (
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground px-1">{title}</h3>
        <AnimatePresence mode="popLayout">
          {items.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "group relative p-4 rounded-xl transition-colors",
                notification.read ? "bg-white/5" : "bg-primary/5 border border-primary/20"
              )}
            >
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar className="h-12 w-12 border-2 border-white/10">
                    <AvatarImage src={notification.fromAvatar} />
                    <AvatarFallback className="bg-primary/20 text-primary">
                      {notification.fromName?.slice(0, 2).toUpperCase() || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <span className={cn(
                    "absolute -bottom-1 -right-1 p-1.5 rounded-full",
                    getNotificationColor(notification.type)
                  )}>
                    {getNotificationIcon(notification.type)}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">{notification.fromName}</span>{" "}
                    <span className="text-muted-foreground">{notification.content}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTime(new Date(notification.createdAt))}
                  </p>

                  {notification.type === "connection_request" && (
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        Accept
                      </Button>
                      <Button size="sm" variant="outline" className="border-white/10">
                        Decline
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!notification.read && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      onClick={() => handleMarkAsRead(notification.id)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-red-500"
                    onClick={() => handleDelete(notification.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground mt-1">
              {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : "You&apos;re all caught up"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="border-white/10"
                onClick={handleMarkAllAsRead}
              >
                <CheckCheck className="h-4 w-4 mr-2" />
                Mark all read
              </Button>
            )}
            <Link href="/settings">
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Settings className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {filterOptions.map((option) => (
            <Button
              key={option.id}
              variant={filter === option.id ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(option.id)}
              className={cn(
                filter === option.id
                  ? "bg-primary hover:bg-primary/90"
                  : "border-white/10 bg-white/5"
              )}
            >
              {option.label}
              {option.id === "unread" && unreadCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                  {unreadCount}
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Notifications List */}
        <GlassCard className="p-4">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-start gap-4 p-4 animate-pulse">
                  <div className="w-12 h-12 rounded-full bg-white/10" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-white/10 rounded w-3/4" />
                    <div className="h-3 bg-white/10 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredNotifications.length === 0 ? (
            <EmptyState
              title="No notifications"
              description={
                filter === "all"
                  ? "When you receive notifications, they&apos;ll appear here"
                  : `No ${filter} notifications`
              }
              className="py-12"
            />
          ) : (
            <div className="space-y-6">
              {renderNotificationGroup("Today", groupedNotifications.today)}
              {renderNotificationGroup("Yesterday", groupedNotifications.yesterday)}
              {renderNotificationGroup("This Week", groupedNotifications.thisWeek)}
              {renderNotificationGroup("Older", groupedNotifications.older)}
            </div>
          )}
        </GlassCard>
      </div>
    </PageTransition>
  )
}
