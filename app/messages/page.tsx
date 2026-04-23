"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Send, MoreVertical, Phone, Video, ArrowLeft, Paperclip, Smile, Mic } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard } from "@/components/glass-card"
import { ChatBubble, TypingIndicator, DateSeparator } from "@/components/chat-bubble"
import { EmptyState } from "@/components/empty-state"
import { PageTransition, FadeInView } from "@/components/page-transition"
import { api } from "@/lib/api"
import type { Conversation, Message } from "@/types"
import { cn } from "@/lib/utils"

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isMobileViewingChat, setIsMobileViewingChat] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    loadConversations()
  }, [])

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation.id)
    }
  }, [selectedConversation])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadConversations = async () => {
    setIsLoading(true)
    const data = await api.conversations.list()
    setConversations(data)
    setIsLoading(false)
  }

  const loadMessages = async (conversationId: string) => {
    const data = await api.messages.list(conversationId)
    setMessages(data)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedConversation) return

    const message = await api.messages.send(selectedConversation.id, newMessage.trim())
    setMessages(prev => [...prev, message])
    setNewMessage("")
    inputRef.current?.focus()

    // Simulate typing response
    setIsTyping(true)
    setTimeout(() => setIsTyping(false), 2000)
  }

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation)
    setIsMobileViewingChat(true)
  }

  const handleBackToList = () => {
    setIsMobileViewingChat(false)
  }

  const filteredConversations = conversations.filter(conv =>
    conv.participantName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (days === 1) {
      return "Yesterday"
    } else if (days < 7) {
      return date.toLocaleDateString([], { weekday: "short" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  const groupMessagesByDate = (messages: Message[]) => {
    const groups: { date: string; messages: Message[] }[] = []
    let currentDate = ""

    messages.forEach(message => {
      const messageDate = new Date(message.createdAt).toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric"
      })

      if (messageDate !== currentDate) {
        currentDate = messageDate
        groups.push({ date: messageDate, messages: [message] })
      } else {
        groups[groups.length - 1].messages.push(message)
      }
    })

    return groups
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)]">
        <div className="h-full flex gap-4">
          {/* Conversations List */}
          <div className={cn(
            "w-full md:w-96 flex-shrink-0 flex flex-col",
            isMobileViewingChat && "hidden md:flex"
          )}>
            <GlassCard className="flex-1 flex flex-col overflow-hidden" padding="none">
              <div className="p-4 border-b border-white/5">
                <motion.h1 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-semibold text-foreground mb-4"
                >
                  Messages
                </motion.h1>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 glass border-white/10 focus:border-primary/30"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-hide">
                {isLoading ? (
                  <div className="p-4 space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center gap-3 animate-pulse">
                        <div className="w-12 h-12 rounded-full bg-secondary shimmer" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-secondary rounded w-24 shimmer" />
                          <div className="h-3 bg-secondary rounded w-40 shimmer" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : filteredConversations.length === 0 ? (
                  <EmptyState
                    title="No conversations"
                    description="Start a conversation by visiting a profile"
                    className="h-full"
                  />
                ) : (
                  <div className="divide-y divide-white/5">
                    {filteredConversations.map((conversation, index) => (
                      <motion.button
                        key={conversation.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleSelectConversation(conversation)}
                        className={cn(
                          "w-full p-4 flex items-center gap-3 hover:bg-white/5 transition-all text-left group",
                          selectedConversation?.id === conversation.id && "bg-primary/10 border-l-2 border-primary"
                        )}
                        whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      >
                        <div className="relative">
                          <Avatar className="h-12 w-12 border-2 border-white/10 group-hover:border-primary/30 transition-colors">
                            <AvatarImage src={conversation.participantAvatar} />
                            <AvatarFallback className="bg-primary/20 text-primary">
                              {conversation.participantName.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.isOnline && (
                            <motion.span 
                              className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-accent rounded-full border-2 border-card"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                              {conversation.participantName}
                            </span>
                            <span className="text-xs text-muted-foreground flex-shrink-0">
                              {formatTime(new Date(conversation.lastMessageAt))}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-sm text-muted-foreground truncate flex-1">
                              {conversation.lastMessage}
                            </p>
                            {conversation.unreadCount > 0 && (
                              <motion.span 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium"
                              >
                                {conversation.unreadCount}
                              </motion.span>
                            )}
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Chat View */}
          <div className={cn(
            "flex-1 flex flex-col",
            !isMobileViewingChat && "hidden md:flex"
          )}>
            {selectedConversation ? (
              <GlassCard className="flex-1 flex flex-col overflow-hidden" padding="none">
                {/* Chat Header */}
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 border-b border-white/5 flex items-center justify-between glass-strong"
                >
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden"
                      onClick={handleBackToList}
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div className="relative">
                      <Avatar className="h-10 w-10 border-2 border-white/10">
                        <AvatarImage src={selectedConversation.participantAvatar} />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {selectedConversation.participantName.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      {selectedConversation.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-card" />
                      )}
                    </div>
                    <div>
                      <h2 className="font-semibold text-foreground">
                        {selectedConversation.participantName}
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        {selectedConversation.isOnline ? (
                          <span className="text-accent">Online</span>
                        ) : (
                          "Last seen recently"
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-primary/10">
                        <Phone className="h-5 w-5" />
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-primary/10">
                        <Video className="h-5 w-5" />
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-primary/10">
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                  <AnimatePresence mode="popLayout">
                    {groupMessagesByDate(messages).map((group) => (
                      <div key={group.date}>
                        <DateSeparator date={group.date} />
                        <div className="space-y-3">
                          {group.messages.map((message, index) => (
                            <ChatBubble
                              key={message.id}
                              message={message}
                              isOwn={message.senderId === "current-user"}
                              showAvatar={
                                index === 0 ||
                                group.messages[index - 1]?.senderId !== message.senderId
                              }
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                    {isTyping && <TypingIndicator />}
                  </AnimatePresence>
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 glass-strong">
                  <div className="flex items-center gap-2">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Paperclip className="h-5 w-5" />
                      </Button>
                    </motion.div>
                    <div className="flex-1 relative">
                      <Input
                        ref={inputRef}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="pr-20 glass border-white/10 focus:border-primary/30"
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <Smile className="h-4 w-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <Mic className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        type="submit"
                        size="icon"
                        disabled={!newMessage.trim()}
                        className="btn-premium h-10 w-10"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </div>
                </form>
              </GlassCard>
            ) : (
              <GlassCard className="flex-1 flex items-center justify-center">
                <FadeInView>
                  <EmptyState
                    title="Select a conversation"
                    description="Choose a conversation from the list to start chatting"
                  />
                </FadeInView>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
