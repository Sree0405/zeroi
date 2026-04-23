'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Briefcase, Zap, Users2, DollarSign, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PostCard } from '@/components/post-card';
import { PageTransition, StaggeredList, StaggeredItem } from '@/components/page-transition';
import { EmptyState } from '@/components/empty-state';
import { getPosts, getPostsByCategory } from '@/lib/api';
import type { Post, PostType } from '@/types';

const postTypes: { value: PostType | 'all'; label: string; icon: typeof Briefcase }[] = [
  { value: 'all', label: 'All', icon: Filter },
  { value: 'job', label: 'Jobs', icon: Briefcase },
  { value: 'project', label: 'Projects', icon: Zap },
  { value: 'collaboration', label: 'Co-Founders', icon: Users2 },
  { value: 'service', label: 'Services', icon: DollarSign }
];

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeType, setActiveType] = useState<PostType | 'all'>('all');

  useEffect(() => {
    async function loadPosts() {
      setIsLoading(true);
      let response;
      if (activeType === 'all') {
        response = await getPosts(1, 20);
        setPosts(response.data);
      } else {
        response = await getPostsByCategory(activeType);
        setPosts(response.data);
      }
      setIsLoading(false);
    }
    loadPosts();
  }, [activeType]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Opportunities</h1>
            <p className="text-muted-foreground">
              Browse the latest jobs, projects, and collaboration opportunities
            </p>
          </div>
          <Link href="/posts/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Post Opportunity
            </Button>
          </Link>
        </div>

        {/* Type Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {postTypes.map(type => (
            <button
              key={type.value}
              onClick={() => setActiveType(type.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeType === type.value
                  ? 'bg-primary text-primary-foreground'
                  : 'glass hover:bg-card/70'
              }`}
            >
              <type.icon className="w-4 h-4" />
              {type.label}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-5 animate-pulse">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary" />
                    <div className="h-4 bg-secondary rounded w-1/3" />
                  </div>
                  <div className="h-6 bg-secondary rounded w-3/4" />
                  <div className="h-4 bg-secondary rounded w-full" />
                  <div className="h-4 bg-secondary rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No opportunities found"
            description={activeType === 'all' 
              ? "There are no open opportunities at the moment. Be the first to post one!"
              : `No ${activeType} opportunities found. Try another category.`}
            action={{
              label: 'Post an Opportunity',
              href: '/posts/new'
            }}
          />
        ) : (
          <StaggeredList className="grid md:grid-cols-2 gap-4">
            {posts.map(post => (
              <StaggeredItem key={post.id}>
                <PostCard post={post} />
              </StaggeredItem>
            ))}
          </StaggeredList>
        )}
      </div>
    </PageTransition>
  );
}
