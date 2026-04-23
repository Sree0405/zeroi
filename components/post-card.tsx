'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, MapPin, Users, Eye, DollarSign, Briefcase, Users2, Zap } from 'lucide-react';
import type { Post } from '@/types';
import { UserAvatar } from './user-avatar';
import { Tag } from './tag';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  compact?: boolean;
}

const typeIcons = {
  job: Briefcase,
  project: Zap,
  collaboration: Users2,
  service: DollarSign
};

const typeColors = {
  job: 'bg-chart-1/10 text-chart-1 border-chart-1/20',
  project: 'bg-accent/10 text-accent border-accent/20',
  collaboration: 'bg-chart-3/10 text-chart-3 border-chart-3/20',
  service: 'bg-chart-4/10 text-chart-4 border-chart-4/20'
};

const typeLabels = {
  job: 'Job',
  project: 'Project',
  collaboration: 'Co-Founder',
  service: 'Service'
};

export function PostCard({ post, compact = false }: PostCardProps) {
  const Icon = typeIcons[post.type];

  const formatBudget = () => {
    if (!post.budget) return null;
    const { min, max, type, currency } = post.budget;
    if (min === 0 && max === 0) return 'Equity';
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    });
    if (type === 'hourly') {
      return `${formatter.format(min)} - ${formatter.format(max)}/hr`;
    }
    return `${formatter.format(min)} - ${formatter.format(max)}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link href={`/posts/${post.id}`}>
        <div
          className={cn(
            'glass rounded-2xl transition-all duration-300 hover:bg-card/70 hover:shadow-xl',
            compact ? 'p-4' : 'p-5'
          )}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <UserAvatar
                src={post.author.avatar}
                name={post.author.name}
                size="md"
              />
              <div>
                <span className="text-sm font-medium text-foreground">
                  {post.author.name}
                </span>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {formatDate(post.createdAt)}
                </div>
              </div>
            </div>
            <span
              className={cn(
                'flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border',
                typeColors[post.type]
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {typeLabels[post.type]}
            </span>
          </div>

          {/* Title & Description */}
          <div className="mt-4">
            <h3 className={cn(
              'font-semibold text-foreground',
              compact ? 'text-base line-clamp-1' : 'text-lg'
            )}>
              {post.title}
            </h3>
            {!compact && (
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {post.description.split('\n')[0]}
              </p>
            )}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {post.skills.slice(0, compact ? 3 : 5).map(skill => (
              <Tag key={skill} variant="default" size="sm">
                {skill}
              </Tag>
            ))}
            {post.skills.length > (compact ? 3 : 5) && (
              <Tag variant="outline" size="sm">
                +{post.skills.length - (compact ? 3 : 5)}
              </Tag>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              {post.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {post.remote ? 'Remote' : post.location.split(',')[0]}
                </span>
              )}
              {post.applicants !== undefined && (
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {post.applicants} applicants
                </span>
              )}
              {post.views !== undefined && (
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {post.views} views
                </span>
              )}
            </div>
            {formatBudget() && (
              <span className="text-sm font-semibold text-foreground">
                {formatBudget()}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
