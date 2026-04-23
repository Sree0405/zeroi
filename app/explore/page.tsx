'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, Grid, List, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProfileCard } from '@/components/profile-card';
import { Tag } from '@/components/tag';
import { GlassCard } from '@/components/glass-card';
import { PageTransition, StaggeredList, StaggeredItem } from '@/components/page-transition';
import { EmptyState } from '@/components/empty-state';
import { searchProfiles, getTrendingSkills } from '@/lib/api';
import { allSkills, skillCategories } from '@/data/skills';
import type { SearchFilters, SearchResult } from '@/types';

type ViewMode = 'grid' | 'list';
type SortOption = 'relevance' | 'rating' | 'recent' | 'active';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Most Relevant' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'recent', label: 'Recently Joined' },
  { value: 'active', label: 'Most Active' }
];

const availabilityOptions = [
  { value: 'available', label: 'Available Now', color: 'bg-accent' },
  { value: 'busy', label: 'Limited Availability', color: 'bg-chart-4' },
  { value: 'unavailable', label: 'Unavailable', color: 'bg-muted-foreground' }
] as const;

export default function ExplorePage() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [trendingSkills, setTrendingSkills] = useState<string[]>([]);

  const [filters, setFilters] = useState<SearchFilters>({
    role: 'all',
    skills: [],
    availability: [],
    sortBy: 'relevance',
    remoteOnly: false
  });

  const loadProfiles = useCallback(async () => {
    setIsLoading(true);
    const response = await searchProfiles(filters, 1, 20);
    setResults(response.data);
    setTotalResults(response.total);
    setIsLoading(false);
  }, [filters]);

  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  useEffect(() => {
    getTrendingSkills().then(res => setTrendingSkills(res.data));
  }, []);

  const toggleSkill = (skill: string) => {
    setFilters(prev => ({
      ...prev,
      skills: prev.skills?.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...(prev.skills || []), skill]
    }));
  };

  const toggleAvailability = (availability: 'available' | 'busy' | 'unavailable') => {
    setFilters(prev => ({
      ...prev,
      availability: prev.availability?.includes(availability)
        ? prev.availability.filter(a => a !== availability)
        : [...(prev.availability || []), availability]
    }));
  };

  const clearFilters = () => {
    setFilters({
      role: 'all',
      skills: [],
      availability: [],
      sortBy: 'relevance',
      remoteOnly: false
    });
  };

  const hasActiveFilters = 
    filters.skills?.length || 
    filters.availability?.length || 
    filters.role !== 'all' ||
    filters.remoteOnly;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Explore Talent</h1>
          <p className="text-muted-foreground">
            Discover skilled professionals for your next project
          </p>
        </div>

        {/* Trending Skills Quick Filter */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium text-muted-foreground">Quick filters:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingSkills.map(skill => (
              <Tag
                key={skill}
                variant={filters.skills?.includes(skill) ? 'primary' : 'outline'}
                size="md"
                onClick={() => toggleSkill(skill)}
                className="cursor-pointer"
              >
                {skill}
              </Tag>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Button
              variant={showFilters ? 'secondary' : 'outline'}
              size="sm"
              className="gap-2"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {(filters.skills?.length || 0) + (filters.availability?.length || 0) + (filters.role !== 'all' ? 1 : 0)}
                </span>
              )}
            </Button>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {totalResults} results
            </span>
            
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as SortOption }))}
              className="bg-secondary text-sm rounded-lg px-3 py-2 border-0 focus:ring-2 focus:ring-ring"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
              <button
                className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <GlassCard padding="md">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Role Filter */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">Role</h3>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'founder', 'provider'].map(role => (
                      <button
                        key={role}
                        onClick={() => setFilters(prev => ({ ...prev, role: role as any }))}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          filters.role === role
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      >
                        {role === 'all' ? 'All' : role.charAt(0).toUpperCase() + role.slice(1) + 's'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Availability Filter */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">Availability</h3>
                  <div className="flex flex-wrap gap-2">
                    {availabilityOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => toggleAvailability(option.value)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          filters.availability?.includes(option.value)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${option.color}`} />
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Remote Only */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">Work Type</h3>
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, remoteOnly: !prev.remoteOnly }))}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filters.remoteOnly
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    Remote Only
                  </button>
                </div>
              </div>

              {/* Skills by Category */}
              <div className="mt-6 pt-6 border-t border-border">
                <h3 className="font-medium text-foreground mb-4">Skills</h3>
                <div className="space-y-4">
                  {Object.entries(skillCategories).map(([category, skills]) => (
                    <div key={category}>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {category}
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {skills.slice(0, 8).map(skill => (
                          <Tag
                            key={skill}
                            variant={filters.skills?.includes(skill) ? 'primary' : 'outline'}
                            size="sm"
                            onClick={() => toggleSkill(skill)}
                            className="cursor-pointer"
                          >
                            {skill}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {filters.skills?.map(skill => (
              <Tag
                key={skill}
                variant="primary"
                size="sm"
                removable
                onRemove={() => toggleSkill(skill)}
              >
                {skill}
              </Tag>
            ))}
            {filters.availability?.map(avail => (
              <Tag
                key={avail}
                variant="accent"
                size="sm"
                removable
                onRemove={() => toggleAvailability(avail)}
              >
                {avail}
              </Tag>
            ))}
            {filters.role !== 'all' && (
              <Tag
                variant="default"
                size="sm"
                removable
                onRemove={() => setFilters(prev => ({ ...prev, role: 'all' }))}
              >
                {filters.role}s only
              </Tag>
            )}
          </div>
        )}

        {/* Results */}
        {isLoading ? (
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-4'}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-5 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-full bg-secondary" />
                  <div className="flex-1 space-y-2">
                    <div className="h-5 bg-secondary rounded w-1/2" />
                    <div className="h-4 bg-secondary rounded w-3/4" />
                    <div className="h-4 bg-secondary rounded w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <EmptyState
            icon={Filter}
            title="No matches found"
            description="Try adjusting your filters or search criteria to find more profiles."
            action={{
              label: 'Clear Filters',
              onClick: clearFilters
            }}
          />
        ) : (
          <StaggeredList
            className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-4'}
          >
            {results.map(result => (
              <StaggeredItem key={result.profile.id}>
                <ProfileCard
                  profile={result.profile}
                  matchScore={result.matchScore}
                  ZEROIeasons={result.ZEROIeasons}
                  compact={viewMode === 'list'}
                />
              </StaggeredItem>
            ))}
          </StaggeredList>
        )}
      </div>
    </PageTransition>
  );
}
