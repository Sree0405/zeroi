'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Search,
  MessageSquare,
  Users,
  Zap,
  Star,
  TrendingUp,
  Shield,
  Clock,
  Sparkles,
  CheckCircle2,
  Globe,
  BarChart3,
  Rocket
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProfileCard } from '@/components/profile-card';
import { PostCard } from '@/components/post-card';
import { Tag } from '@/components/tag';
import { GlassCard, FeatureCard, StatCard } from '@/components/glass-card';
import { PageTransition, StaggeredList, StaggeredItem, FadeInView, FloatingElement, HeroReveal } from '@/components/page-transition';
import { getFeaturedProfiles, getPosts, getTrendingSkills, getRecentlyActiveProfiles } from '@/lib/api';
import type { Profile, Post } from '@/types';

const features = [
  {
    icon: Search,
    title: 'Smart Matching',
    description: 'AI-powered matching finds the perfect fit based on skills, experience, and working style preferences.'
  },
  {
    icon: MessageSquare,
    title: 'Real-time Chat',
    description: 'Connect instantly with built-in messaging, video calls, and collaboration tools.'
  },
  {
    icon: Shield,
    title: 'Verified Profiles',
    description: 'Every profile is verified to ensure quality, trust, and authentic connections.'
  },
  {
    icon: Clock,
    title: 'Fast Response',
    description: 'Most professionals respond within 2 hours, keeping your projects moving forward.'
  }
];

const stats = [
  { value: '10K+', label: 'Active Users', icon: Users },
  { value: '5K+', label: 'Projects Done', icon: Rocket },
  { value: '98%', label: 'Success Rate', icon: BarChart3 },
  { value: '<2hrs', label: 'Response Time', icon: Clock }
];

const testimonials = [
  {
    quote: "Found an amazing designer within hours. The matching algorithm is incredibly accurate.",
    author: "Sarah Chen",
    role: "Founder, TechStart",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "The quality of talent here is unmatched. Every project has exceeded expectations.",
    author: "Marcus Johnson",
    role: "CTO, InnovateCo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  }
];

export default function HomePage() {
  const [featuredProfiles, setFeaturedProfiles] = useState<Profile[]>([]);
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [trendingSkills, setTrendingSkills] = useState<string[]>([]);
  const [recentlyActive, setRecentlyActive] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [profilesRes, postsRes, skillsRes, activeRes] = await Promise.all([
        getFeaturedProfiles(),
        getPosts(1, 3),
        getTrendingSkills(),
        getRecentlyActiveProfiles(6)
      ]);

      setFeaturedProfiles(profilesRes.data);
      setRecentPosts(postsRes.data);
      setTrendingSkills(skillsRes.data);
      setRecentlyActive(activeRes.data);
      setIsLoading(false);
    }

    loadData();
  }, []);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative px-4 py-16 md:py-24 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-chart-3/10 rounded-full blur-3xl float-slow" />
        
        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl">
            <HeroReveal>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary text-sm font-medium mb-8">
                  <Sparkles className="w-4 h-4" />
                  The Future of Talent Matching
                  <ArrowRight className="w-3 h-3" />
                </span>
              </motion.div>
            </HeroReveal>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-8 text-balance"
            >
              Connect with{' '}
              <span className="gradient-text">World-Class</span>{' '}
              <br className="hidden md:block" />
              Talent for Your{' '}
              <span className="gradient-text">Next Big Thing</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl text-pretty leading-relaxed"
            >
              A premium marketplace where ambitious founders discover and collaborate
              with top-tier designers, engineers, and growth experts. Build faster, build better.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/explore">
                <Button size="lg" className="w-full sm:w-auto gap-2 btn-premium h-12 px-8 text-base">
                  Explore Talent
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/posts">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base glass hover:bg-white/5">
                  Browse Opportunities
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-4 mt-12"
            >
              <div className="flex -space-x-3">
                {recentlyActive.slice(0, 4).map((profile, i) => (
                  <motion.img
                    key={profile.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-10 h-10 rounded-full border-2 border-background object-cover"
                  />
                ))}
              </div>
              <div className="text-sm">
                <span className="text-foreground font-medium">500+ professionals</span>
                <span className="text-muted-foreground"> joined this week</span>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <StatCard
                  label={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trending Skills Section */}
      <section className="px-4 py-16 relative">
        <div className="absolute inset-0 section-divider top-0" />
        <div className="max-w-7xl mx-auto">
          <FadeInView>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Trending Skills</h2>
                <p className="text-sm text-muted-foreground">Most in-demand this week</p>
              </div>
            </div>
          </FadeInView>
          
          <FadeInView delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {trendingSkills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <Link href={`/search?skills=${encodeURIComponent(skill)}`}>
                    <Tag variant="primary" size="lg" className="cursor-pointer">
                      {skill}
                    </Tag>
                  </Link>
                </motion.div>
              ))}
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Featured Profiles */}
      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <FadeInView>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Featured Talent</h2>
                <p className="text-muted-foreground mt-2">
                  Top-rated professionals ready to help you build
                </p>
              </div>
              <Link href="/explore">
                <Button variant="ghost" className="gap-2 group">
                  View All
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </FadeInView>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="glass rounded-2xl p-5">
                  <div className="flex gap-4 animate-pulse">
                    <div className="w-16 h-16 rounded-full bg-secondary shimmer" />
                    <div className="flex-1 space-y-3">
                      <div className="h-5 bg-secondary rounded w-1/2 shimmer" />
                      <div className="h-4 bg-secondary rounded w-3/4 shimmer" />
                      <div className="h-4 bg-secondary rounded w-1/3 shimmer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredProfiles.map((profile, index) => (
                <ProfileCard key={profile.id} profile={profile} showActions={false} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto relative">
          <FadeInView>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-sm text-primary font-medium mb-4">
                <Zap className="w-4 h-4" />
                Why Choose ZEROI
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Everything You Need to Build Great Teams
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-pretty text-lg">
                From discovery to collaboration, we provide the tools to make
                hiring and working with top talent seamless.
              </p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
              <FadeInView key={feature.title} delay={index * 0.1}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <FadeInView>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Latest Opportunities</h2>
                <p className="text-muted-foreground mt-2">
                  Fresh projects and job postings from top founders
                </p>
              </div>
              <Link href="/posts">
                <Button variant="ghost" className="gap-2 group">
                  View All
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </FadeInView>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="glass rounded-2xl p-5">
                  <div className="animate-pulse space-y-3">
                    <div className="h-5 bg-secondary rounded w-3/4 shimmer" />
                    <div className="h-4 bg-secondary rounded w-full shimmer" />
                    <div className="h-4 bg-secondary rounded w-2/3 shimmer" />
                    <div className="flex gap-2 mt-4">
                      <div className="h-6 bg-secondary rounded-full w-16 shimmer" />
                      <div className="h-6 bg-secondary rounded-full w-20 shimmer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <StaggeredList className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentPosts.map(post => (
                <StaggeredItem key={post.id}>
                  <PostCard post={post} />
                </StaggeredItem>
              ))}
            </StaggeredList>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <FadeInView>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Trusted by Founders Worldwide
              </h2>
              <p className="text-muted-foreground">
                See what our community has to say
              </p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <FadeInView key={testimonial.author} delay={index * 0.15}>
                <GlassCard variant="hover" padding="lg" className="h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-chart-4 fill-chart-4" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6 text-lg leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
                    />
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Active */}
      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <FadeInView>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Recently Active</h2>
                <p className="text-sm text-muted-foreground">Online and ready to connect</p>
              </div>
            </div>
          </FadeInView>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {recentlyActive.map((profile, index) => (
              <Link key={profile.id} href={`/profile/${profile.id}`}>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="flex-shrink-0 w-52 glass-hover rounded-xl p-5 text-center group"
                >
                  <div className="relative w-18 h-18 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-lg opacity-0 group-hover:opacity-40 transition-opacity scale-110" />
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="relative w-full h-full rounded-full object-cover ring-2 ring-border group-hover:ring-primary/50 transition-all"
                    />
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-accent rounded-full border-2 border-background pulse-glow" />
                  </div>
                  <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                    {profile.name}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate mt-1">
                    {profile.skills[0]?.name}
                  </p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <Star className="w-3 h-3 text-chart-4 fill-chart-4" />
                    <span className="text-xs text-muted-foreground">{profile.rating}</span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <FadeInView>
            <GlassCard variant="glow" padding="xl" className="text-center relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/15 rounded-full blur-3xl" />
              
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6"
                >
                  <Rocket className="w-8 h-8 text-primary-foreground" />
                </motion.div>
                
                <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  Ready to Find Your Perfect Match?
                </h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-pretty text-lg">
                  Join thousands of founders and professionals already building
                  amazing things together on ZEROI.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/explore">
                    <Button size="lg" className="w-full sm:w-auto gap-2 btn-premium h-12 px-8">
                      <Search className="w-4 h-4" />
                      Find Talent
                    </Button>
                  </Link>
                  <Link href="/posts/new">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 glass">
                      Post a Project
                    </Button>
                  </Link>
                </div>
              </div>
            </GlassCard>
          </FadeInView>
        </div>
      </section>
    </PageTransition>
  );
}
