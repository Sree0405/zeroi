"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  Users,
  MessageSquare,
  Eye,
  TrendingUp,
  Bell,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Clock
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard } from "@/components/glass-card"
import { PageTransition } from "@/components/page-transition"
import { api } from "@/lib/api"
import type { Notification, Profile } from "@/types"
import { cn } from "@/lib/utils"

interface StatCard {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: React.ReactNode
  color: string
}

const statCards: StatCard[] = [
  {
    title: "Profile Views",
    value: "2,847",
    change: 12.5,
    changeLabel: "vs last month",
    icon: <Eye className="h-5 w-5" />,
    color: "from-blue-500/20 to-blue-600/20"
  },
  {
    title: "Messages",
    value: "156",
    change: 8.2,
    changeLabel: "vs last month",
    icon: <MessageSquare className="h-5 w-5" />,
    color: "from-violet-500/20 to-violet-600/20"
  },
  {
    title: "Connections",
    value: "89",
    change: -2.4,
    changeLabel: "vs last month",
    icon: <Users className="h-5 w-5" />,
    color: "from-emerald-500/20 to-emerald-600/20"
  },
  {
    title: "Engagement Rate",
    value: "24.8%",
    change: 5.7,
    changeLabel: "vs last month",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "from-amber-500/20 to-amber-600/20"
  }
]

const recentActivity = [
  {
    id: "1",
    type: "view",
    user: "Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    action: "viewed your profile",
    time: "2 minutes ago"
  },
  {
    id: "2",
    type: "message",
    user: "Marcus Johnson",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    action: "sent you a message",
    time: "15 minutes ago"
  },
  {
    id: "3",
    type: "connection",
    user: "Elena Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    action: "wants to connect",
    time: "1 hour ago"
  },
  {
    id: "4",
    type: "like",
    user: "David Park",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    action: "liked your post",
    time: "3 hours ago"
  }
]

const upcomingMeetings = [
  {
    id: "1",
    title: "Strategy Call with Elena",
    time: "Today, 2:00 PM",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
  },
  {
    id: "2",
    title: "Product Review",
    time: "Tomorrow, 10:00 AM",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
  },
  {
    id: "3",
    title: "Team Sync",
    time: "Friday, 3:30 PM",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
  }
]

export default function DashboardPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [recommendedProfiles, setRecommendedProfiles] = useState<Profile[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      const [notifs, profiles] = await Promise.all([
        api.notifications.list(),
        api.profiles.list({ limit: 3 })
      ])
      setNotifications(notifs.slice(0, 5))
      setRecommendedProfiles(profiles)
      setIsLoading(false)
    }
    loadData()
  }, [])

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              Welcome back, Alex
            </h1>
            <p className="text-muted-foreground mt-1">
              Here&apos;s what&apos;s happening with your profile today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-white/10 bg-white/5">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Call
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
              <span className="ml-2 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                {notifications.length}
              </span>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-5">
                <div className="flex items-start justify-between">
                  <div className={cn(
                    "p-2.5 rounded-xl bg-gradient-to-br",
                    stat.color
                  )}>
                    {stat.icon}
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <span className={cn(
                    "flex items-center text-sm font-medium",
                    stat.change >= 0 ? "text-green-500" : "text-red-500"
                  )}>
                    {stat.change >= 0 ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {Math.abs(stat.change)}%
                  </span>
                  <span className="text-sm text-muted-foreground">{stat.changeLabel}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <Avatar className="h-10 w-10 border-2 border-white/10">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {activity.user.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{activity.user}</span>{" "}
                        <span className="text-muted-foreground">{activity.action}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">
                      View
                    </Button>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Meetings */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Upcoming</h2>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {upcomingMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                  >
                    <Avatar className="h-9 w-9 border border-white/10">
                      <AvatarImage src={meeting.avatar} />
                      <AvatarFallback className="bg-primary/20 text-primary text-xs">
                        {meeting.title.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {meeting.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{meeting.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Recommended Connections */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Recommended</h2>
                <Link href="/explore">
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                    See All
                  </Button>
                </Link>
              </div>
              <div className="space-y-3">
                {isLoading ? (
                  [...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 animate-pulse">
                      <div className="w-10 h-10 rounded-full bg-white/10" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-white/10 rounded w-24" />
                        <div className="h-2 bg-white/10 rounded w-16" />
                      </div>
                    </div>
                  ))
                ) : (
                  recommendedProfiles.map((profile) => (
                    <Link
                      key={profile.id}
                      href={`/profile/${profile.id}`}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <Avatar className="h-10 w-10 border-2 border-white/10">
                        <AvatarImage src={profile.avatar} />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {profile.displayName.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {profile.displayName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {profile.title}
                        </p>
                      </div>
                      <Button size="sm" variant="outline" className="border-white/10 text-xs">
                        Connect
                      </Button>
                    </Link>
                  ))
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
