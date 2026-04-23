'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, MapPin, Clock, MessageSquare, Bookmark, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';
import type { Profile } from '@/types';
import { UserAvatar } from './user-avatar';
import { Tag } from './tag';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProfileCardProps {
  profile: Profile;
  matchScore?: number;
  ZEROIeasons?: string[];
  compact?: boolean;
  showActions?: boolean;
  onMessage?: () => void;
  onSave?: () => void;
  isSaved?: boolean;
  index?: number;
}

export function ProfileCard({
  profile,
  matchScore,
  ZEROIeasons,
  compact = false,
  showActions = true,
  onMessage,
  onSave,
  isSaved = false,
  index = 0
}: ProfileCardProps) {
  const topSkills = profile.skills.slice(0, compact ? 3 : 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        y: -6, 
        scale: 1.02,
        transition: { duration: 0.25, ease: 'easeOut' }
      }}
      className="group relative"
    >
      <Link href={`/profile/${profile.id}`}>
        <div
          className={cn(
            'glass-hover rounded-2xl relative overflow-hidden',
            compact ? 'p-4' : 'p-5'
          )}
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Match Score Badge */}
          {matchScore && (
            <motion.div 
              className="absolute -top-2 -right-2 z-10"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-accent blur-md opacity-50" />
                <div className="relative bg-gradient-to-br from-accent to-primary px-3 py-1.5 rounded-full text-xs font-bold text-accent-foreground shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {matchScore}% Match
                </div>
              </div>
            </motion.div>
          )}

          {/* Featured badge glow */}
          {profile.featured && (
            <div className="absolute top-3 right-3 z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-chart-4 blur-sm opacity-40" />
                <span className="relative px-2 py-1 text-[10px] font-bold bg-gradient-to-r from-chart-4/90 to-chart-4/70 text-chart-4-foreground rounded-md flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  FEATURED
                </span>
              </div>
            </div>
          )}

          <div className="relative flex items-start gap-4">
            {/* Avatar with ring effect */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity scale-110" />
              <UserAvatar
                src={profile.avatar}
                name={profile.name}
                size={compact ? 'lg' : 'xl'}
                status={profile.availability}
                showStatus
                className="ring-2 ring-border group-hover:ring-primary/30 transition-all"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className={cn(
                  'font-semibold text-foreground truncate group-hover:text-primary transition-colors',
                  compact ? 'text-base' : 'text-lg'
                )}>
                  {profile.name}
                </h3>
                {profile.verified && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  </motion.div>
                )}
              </div>

              {profile.headline && !compact && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-1 group-hover:text-muted-foreground/80 transition-colors">
                  {profile.headline}
                </p>
              )}

              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                {profile.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {profile.location.split(',')[0]}
                  </span>
                )}
                {profile.rating && (
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-chart-4 fill-chart-4" />
                    <span className="font-medium text-foreground">{profile.rating}</span>
                    <span>({profile.reviewCount})</span>
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {profile.activity.responseTime}
                </span>
              </div>

              {/* Skills with stagger animation */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {topSkills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Tag variant="skill" size="sm" className="group-hover:bg-primary/15 transition-colors">
                      {skill.name}
                    </Tag>
                  </motion.div>
                ))}
                {profile.skills.length > topSkills.length && (
                  <Tag variant="outline" size="sm">
                    +{profile.skills.length - topSkills.length}
                  </Tag>
                )}
              </div>

              {/* Match Reasons */}
              {ZEROIeasons && ZEROIeasons.length > 0 && !compact && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ZEROIeasons.slice(0, 3).map((reason, i) => (
                    <motion.span
                      key={reason}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full border border-accent/20"
                    >
                      {reason}
                    </motion.span>
                  ))}
                </div>
              )}
            </div>

            {/* Rate & Actions */}
            {showActions && !compact && (
              <div className="flex flex-col items-end gap-3">
                <div className="text-right">
                  <span className="text-xl font-bold gradient-text-static">
                    ${profile.preferences.budget.min}
                  </span>
                  <span className="text-sm text-muted-foreground">/hr</span>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 hover:bg-primary/10"
                    onClick={(e) => {
                      e.preventDefault();
                      onSave?.();
                    }}
                  >
                    <Bookmark
                      className={cn(
                        'w-4 h-4 transition-colors',
                        isSaved && 'fill-primary text-primary'
                      )}
                    />
                  </Button>
                  <Button
                    size="sm"
                    className="h-8 btn-premium"
                    onClick={(e) => {
                      e.preventDefault();
                      onMessage?.();
                    }}
                  >
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Message
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
