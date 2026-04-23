'use client';

import { motion } from 'framer-motion';
import { Check, CheckCheck, Clock } from 'lucide-react';
import type { Message, MessageStatus } from '@/types';
import { cn } from '@/lib/utils';

interface ChatBubbleProps {
  message: Message;
  isOwn: boolean;
  showTimestamp?: boolean;
  showAvatar?: boolean;
}

function StatusIcon({ status }: { status: MessageStatus }) {
  switch (status) {
    case 'sending':
      return <Clock className="w-3 h-3 text-primary-foreground/50 animate-pulse" />;
    case 'sent':
      return <Check className="w-3 h-3 text-primary-foreground/60" />;
    case 'delivered':
      return <CheckCheck className="w-3 h-3 text-primary-foreground/60" />;
    case 'read':
      return <CheckCheck className="w-3 h-3 text-accent" />;
    default:
      return null;
  }
}

export function ChatBubble({ message, isOwn, showTimestamp = true, showAvatar }: ChatBubbleProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.3, 
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={cn(
        'flex',
        isOwn ? 'justify-end' : 'justify-start'
      )}
    >
      <motion.div
        whileHover={{ scale: 1.01 }}
        className={cn(
          'max-w-[75%] rounded-2xl px-4 py-3 relative group',
          isOwn
            ? 'bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-br-md shadow-lg shadow-primary/20'
            : 'glass rounded-bl-md'
        )}
      >
        {/* Subtle glow effect on hover */}
        {isOwn && (
          <div className="absolute inset-0 rounded-2xl rounded-br-md bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        
        <p className="text-sm whitespace-pre-wrap break-words relative">
          {message.content}
        </p>
        
        {showTimestamp && (
          <div
            className={cn(
              'flex items-center gap-1.5 mt-1.5 relative',
              isOwn ? 'justify-end' : 'justify-start'
            )}
          >
            <span
              className={cn(
                'text-[10px]',
                isOwn ? 'text-primary-foreground/60' : 'text-muted-foreground'
              )}
            >
              {formatTime(message.timestamp)}
            </span>
            {isOwn && <StatusIcon status={message.status} />}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// Enhanced typing indicator with premium animation
export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="flex justify-start"
    >
      <div className="glass rounded-2xl rounded-bl-md px-4 py-3">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-gradient-to-br from-primary to-accent"
              animate={{ 
                y: [0, -6, 0],
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Date separator component
export function DateSeparator({ date }: { date: string }) {
  return (
    <div className="flex items-center justify-center py-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="px-4 py-1.5 rounded-full glass text-xs text-muted-foreground font-medium"
      >
        {date}
      </motion.div>
    </div>
  );
}

// Message reactions (optional enhancement)
export function MessageReactions({ 
  reactions 
}: { 
  reactions: { emoji: string; count: number }[] 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-1 mt-1"
    >
      {reactions.map((reaction, i) => (
        <motion.button
          key={i}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 px-2 py-0.5 rounded-full glass text-xs hover:bg-white/10 transition-colors"
        >
          <span>{reaction.emoji}</span>
          <span className="text-muted-foreground">{reaction.count}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
