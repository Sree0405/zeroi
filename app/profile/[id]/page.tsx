'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Globe,
  Star,
  Clock,
  CheckCircle2,
  MessageSquare,
  Bookmark,
  Share2,
  Briefcase,
  Calendar,
  Award,
  TrendingUp,
  Users,
  Zap,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/user-avatar';
import { Tag } from '@/components/tag';
import { GlassCard } from '@/components/glass-card';
import { SkillProgress } from '@/components/skill-badge';
import { PageTransition, FadeInView, StaggeredList, StaggeredItem } from '@/components/page-transition';
import { getProfileById, isProfileSaved, saveProfile, unsaveProfile } from '@/lib/api';
import type { Profile } from '@/types';
import { cn } from '@/lib/utils';

const availabilityLabels = {
  available: 'Available for work',
  busy: 'Limited availability',
  unavailable: 'Not available'
};

const availabilityColors = {
  available: 'text-accent',
  busy: 'text-chart-4',
  unavailable: 'text-muted-foreground'
};

export default function ProfileDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'portfolio' | 'reviews'>('about');

  useEffect(() => {
    async function loadProfile() {
      if (!params.id) return;
      const [profileRes, savedRes] = await Promise.all([
        getProfileById(params.id as string),
        isProfileSaved(params.id as string)
      ]);
      setProfile(profileRes.data);
      setIsSaved(savedRes.data);
      setIsLoading(false);
    }
    loadProfile();
  }, [params.id]);

  const toggleSave = async () => {
    if (!profile) return;
    if (isSaved) {
      await unsaveProfile(profile.id);
      setIsSaved(false);
    } else {
      await saveProfile(profile.id);
      setIsSaved(true);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="glass rounded-2xl overflow-hidden">
          <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 shimmer" />
          <div className="p-6 -mt-12">
            <div className="flex gap-4 animate-pulse">
              <div className="w-24 h-24 rounded-full bg-secondary ring-4 ring-card shimmer" />
              <div className="flex-1 space-y-3 pt-8">
                <div className="h-7 bg-secondary rounded w-1/3 shimmer" />
                <div className="h-5 bg-secondary rounded w-1/2 shimmer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Profile not found</h1>
        <Button onClick={() => router.push('/explore')}>Browse Profiles</Button>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 gap-2 group"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back
          </Button>
        </motion.div>

        {/* Hero Section */}
        <GlassCard padding="none" className="overflow-hidden mb-6">
          {/* Cover Image with gradient overlay */}
          <div className="relative h-36 md:h-52">
            {profile.coverImage ? (
              <Image
                src={profile.coverImage}
                alt=""
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/30 via-accent/20 to-chart-3/20" />
            )}
            {/* Gradient overlays for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            
            {/* Floating decoration */}
            <div className="absolute top-4 right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl float" />
          </div>

          {/* Profile Info */}
          <div className="relative px-4 md:px-8 pb-8">
            {/* Avatar with glow effect */}
            <div className="absolute -top-14 md:-top-18 left-4 md:left-8">
              <motion.div 
                className="relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-xl opacity-50 scale-110" />
                <UserAvatar
                  src={profile.avatar}
                  name={profile.name}
                  size="2xl"
                  status={profile.availability}
                  showStatus
                  className="ring-4 ring-card relative"
                />
              </motion.div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 mb-10 md:mb-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="icon" onClick={toggleSave} className="hover:bg-primary/10">
                  <Bookmark className={cn('w-5 h-5', isSaved && 'fill-primary text-primary')} />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                  <Share2 className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="gap-2 btn-premium">
                  <MessageSquare className="w-4 h-4" />
                  Message
                </Button>
              </motion.div>
            </div>

            {/* Name & Info */}
            <motion.div 
              className="mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  {profile.name}
                </h1>
                {profile.verified && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring' }}
                  >
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </motion.div>
                )}
                {profile.featured && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="px-2.5 py-1 text-xs font-bold bg-gradient-to-r from-chart-4/20 to-chart-4/10 text-chart-4 rounded-md flex items-center gap-1"
                  >
                    <TrendingUp className="w-3 h-3" />
                    FEATURED
                  </motion.span>
                )}
              </div>

              {profile.headline && (
                <p className="text-muted-foreground mt-2 text-lg">{profile.headline}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 mt-5 text-sm">
                {profile.location && (
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {profile.location}
                  </span>
                )}
                {profile.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    Website
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {profile.rating && (
                  <span className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-chart-4 fill-chart-4" />
                    <span className="font-semibold text-foreground">{profile.rating}</span>
                    <span className="text-muted-foreground">({profile.reviewCount} reviews)</span>
                  </span>
                )}
              </div>

              {/* Availability & Response Badges */}
              <div className="flex flex-wrap gap-3 mt-5">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-xl glass',
                    profile.availability === 'available' && 'border-accent/30',
                    profile.availability === 'busy' && 'border-chart-4/30'
                  )}
                >
                  <span className={cn(
                    'w-2.5 h-2.5 rounded-full',
                    profile.availability === 'available' ? 'bg-accent pulse-glow' :
                    profile.availability === 'busy' ? 'bg-chart-4' : 'bg-muted-foreground'
                  )} />
                  <span className={cn('text-sm font-medium', availabilityColors[profile.availability])}>
                    {availabilityLabels[profile.availability]}
                  </span>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass"
                >
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Responds in</span>
                  <span className="text-sm font-medium text-foreground">{profile.activity.responseTime}</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </GlassCard>

        {/* Quick Stats Bar */}
        <FadeInView delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { icon: Briefcase, label: 'Projects', value: profile.activity.completedProjects },
              { icon: Star, label: 'Rating', value: profile.rating || 'N/A' },
              { icon: Zap, label: 'Response', value: `${profile.activity.responseRate}%` },
              { icon: Users, label: 'Clients', value: '50+' }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <GlassCard variant="hover" padding="sm" hoverable className="text-center py-4">
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="text-xl font-bold gradient-text-static">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </FadeInView>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio */}
            <FadeInView delay={0.3}>
              <GlassCard>
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  About
                </h2>
                <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{profile.bio}</p>
              </GlassCard>
            </FadeInView>

            {/* Skills Matrix */}
            <FadeInView delay={0.4}>
              <GlassCard>
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Skills & Expertise
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {profile.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                    >
                      <SkillProgress skill={skill} />
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </FadeInView>

            {/* Experience Timeline */}
            {profile.experience.length > 0 && (
              <FadeInView delay={0.5}>
                <GlassCard>
                  <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Experience
                  </h2>
                  <div className="space-y-6">
                    {profile.experience.map((exp, index) => (
                      <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="relative pl-8 group"
                      >
                        {/* Timeline line */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />
                        
                        {/* Timeline dot */}
                        <div className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/30 group-hover:scale-125 transition-transform" />
                        
                        <div className="glass rounded-xl p-4 group-hover:bg-card/70 transition-colors">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-foreground">{exp.title}</h3>
                              <p className="text-muted-foreground">{exp.company}</p>
                            </div>
                            <div className="text-sm text-right">
                              <span className="text-muted-foreground">{exp.duration}</span>
                              {exp.current && (
                                <span className="block text-accent text-xs font-medium mt-1">Current</span>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-3">{exp.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </FadeInView>
            )}

            {/* Portfolio */}
            {profile.portfolio.length > 0 && (
              <FadeInView delay={0.6}>
                <GlassCard>
                  <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Portfolio
                  </h2>
                  <StaggeredList className="space-y-4" staggerDelay={0.1}>
                    {profile.portfolio.map(item => (
                      <StaggeredItem key={item.id}>
                        <motion.div 
                          whileHover={{ scale: 1.01 }}
                          className="p-5 rounded-xl glass-hover card-glow group"
                        >
                          <h3 className="font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <div className="space-y-3 text-sm">
                            <div className="flex gap-3">
                              <span className="font-medium text-muted-foreground w-20">Problem</span>
                              <p className="text-foreground/90 flex-1">{item.problem}</p>
                            </div>
                            <div className="flex gap-3">
                              <span className="font-medium text-muted-foreground w-20">Solution</span>
                              <p className="text-foreground/90 flex-1">{item.solution}</p>
                            </div>
                            <div className="flex gap-3">
                              <span className="font-medium text-muted-foreground w-20">Outcome</span>
                              <p className="text-accent flex-1 font-medium">{item.outcome}</p>
                            </div>
                            {item.tags && (
                              <div className="flex flex-wrap gap-1.5 pt-2">
                                {item.tags.map(tag => (
                                  <Tag key={tag} variant="outline" size="sm">{tag}</Tag>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      </StaggeredItem>
                    ))}
                  </StaggeredList>
                </GlassCard>
              </FadeInView>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Rate Card */}
            <FadeInView delay={0.3} direction="right">
              <GlassCard variant="glow" className="sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Hourly Rate</h3>
                <div className="text-3xl font-bold gradient-text-static mb-1">
                  ${profile.preferences.budget.min} - ${profile.preferences.budget.max}
                </div>
                <span className="text-sm text-muted-foreground">per hour</span>
                <Button className="w-full mt-6 gap-2 btn-premium h-11">
                  <Briefcase className="w-4 h-4" />
                  Hire {profile.name.split(' ')[0]}
                </Button>
                <Button variant="outline" className="w-full mt-3 glass">
                  Schedule a Call
                </Button>
              </GlassCard>
            </FadeInView>

            {/* Work Preferences */}
            <FadeInView delay={0.4} direction="right">
              <GlassCard>
                <h3 className="font-semibold text-foreground mb-4">Work Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Work Type</span>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {profile.preferences.workType.map(type => (
                        <Tag key={type} variant="default" size="sm">
                          {type.replace('-', ' ')}
                        </Tag>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Timezone</span>
                    <p className="text-foreground mt-1">{profile.preferences.timezone.split('/')[1]?.replace('_', ' ')}</p>
                  </div>
                  {profile.preferences.remoteOnly && (
                    <Tag variant="accent" size="sm">Remote Only</Tag>
                  )}
                </div>
              </GlassCard>
            </FadeInView>

            {/* Activity Stats */}
            <FadeInView delay={0.5} direction="right">
              <GlassCard>
                <h3 className="font-semibold text-foreground mb-4">Activity</h3>
                <div className="space-y-4 text-sm">
                  {[
                    { label: 'Response Rate', value: `${profile.activity.responseRate}%` },
                    { label: 'Completed Projects', value: profile.activity.completedProjects },
                    { label: 'Last Active', value: 'Just now', highlight: true }
                  ].map((item, i) => (
                    <motion.div 
                      key={item.label}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="flex justify-between items-center"
                    >
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className={cn(
                        'font-medium',
                        item.highlight ? 'text-accent' : 'text-foreground'
                      )}>
                        {item.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </FadeInView>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
