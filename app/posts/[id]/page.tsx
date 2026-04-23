'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Eye,
  DollarSign,
  Briefcase,
  Clock,
  CheckCircle2,
  MessageSquare,
  Bookmark,
  Share2,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/user-avatar';
import { Tag } from '@/components/tag';
import { GlassCard } from '@/components/glass-card';
import { PageTransition } from '@/components/page-transition';
import { getPostById } from '@/lib/api';
import type { Post } from '@/types';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      if (!params.id) return;
      const response = await getPostById(params.id as string);
      setPost(response.data);
      setIsLoading(false);
    }
    loadPost();
  }, [params.id]);

  const formatBudget = () => {
    if (!post?.budget) return null;
    const { min, max, type, currency } = post.budget;
    if (min === 0 && max === 0) return 'Equity / Co-founder';
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    });
    if (type === 'hourly') {
      return `${formatter.format(min)} - ${formatter.format(max)} / hour`;
    }
    return `${formatter.format(min)} - ${formatter.format(max)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="glass rounded-2xl p-6 animate-pulse">
          <div className="h-8 bg-secondary rounded w-3/4 mb-4" />
          <div className="h-4 bg-secondary rounded w-full mb-2" />
          <div className="h-4 bg-secondary rounded w-2/3" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Post not found</h1>
        <Button onClick={() => router.push('/posts')}>Back to Posts</Button>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 gap-2"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <GlassCard>
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <Tag
                    variant={
                      post.type === 'job' ? 'primary' :
                      post.type === 'project' ? 'accent' : 'default'
                    }
                    size="sm"
                    className="mb-3"
                  >
                    {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                  </Tag>
                  <h1 className="text-2xl font-bold text-foreground text-balance">
                    {post.title}
                  </h1>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Bookmark className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Posted {formatDate(post.createdAt)}
                </span>
                {post.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {post.remote ? 'Remote' : post.location}
                  </span>
                )}
                {post.applicants !== undefined && (
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {post.applicants} applicants
                  </span>
                )}
                {post.views !== undefined && (
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {post.views} views
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-foreground/90">
                  {post.description}
                </div>
              </div>

              {/* Requirements */}
              {post.requirements && post.requirements.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-lg font-semibold text-foreground mb-4">
                    Requirements
                  </h2>
                  <ul className="space-y-2">
                    {post.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Skills */}
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Required Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {post.skills.map(skill => (
                    <Tag key={skill} variant="skill" size="md">
                      {skill}
                    </Tag>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Budget Card */}
            <GlassCard>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <DollarSign className="w-4 h-4" />
                <span className="text-sm">Budget</span>
              </div>
              <div className="text-xl font-bold text-foreground">
                {formatBudget() || 'Negotiable'}
              </div>
              {post.duration && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3">
                  <Clock className="w-4 h-4" />
                  {post.duration}
                </div>
              )}

              <Button className="w-full mt-4 gap-2">
                <MessageSquare className="w-4 h-4" />
                Apply Now
              </Button>
            </GlassCard>

            {/* Author Card */}
            <GlassCard>
              <h3 className="font-semibold text-foreground mb-4">Posted by</h3>
              <Link href={`/profile/${post.author.id}`}>
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors -mx-3">
                  <UserAvatar
                    src={post.author.avatar}
                    name={post.author.name}
                    size="lg"
                    status={post.author.availability}
                    showStatus
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-medium text-foreground">
                        {post.author.name}
                      </span>
                      {post.author.verified && (
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {post.author.headline}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </div>
              </Link>
            </GlassCard>

            {/* Deadline */}
            {post.deadline && (
              <GlassCard>
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Application Deadline</span>
                </div>
                <div className="font-semibold text-foreground">
                  {formatDate(post.deadline)}
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
