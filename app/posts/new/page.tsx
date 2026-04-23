'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, Zap, Users2, DollarSign, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GlassCard } from '@/components/glass-card';
import { Tag } from '@/components/tag';
import { PageTransition } from '@/components/page-transition';
import { allSkills } from '@/data/skills';
import type { PostType } from '@/types';

const postTypes: { value: PostType; label: string; icon: typeof Briefcase; description: string }[] = [
  { value: 'job', label: 'Job', icon: Briefcase, description: 'Full-time or part-time position' },
  { value: 'project', label: 'Project', icon: Zap, description: 'Short-term project or gig' },
  { value: 'collaboration', label: 'Co-Founder', icon: Users2, description: 'Looking for a partner' },
  { value: 'service', label: 'Service', icon: DollarSign, description: 'Offering your services' }
];

export default function CreatePostPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    type: 'project' as PostType,
    title: '',
    description: '',
    skills: [] as string[],
    budgetMin: '',
    budgetMax: '',
    budgetType: 'fixed' as 'fixed' | 'hourly',
    duration: '',
    location: '',
    remote: true
  });
  const [skillInput, setSkillInput] = useState('');
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);

  const filteredSkills = allSkills.filter(
    skill => 
      skill.toLowerCase().includes(skillInput.toLowerCase()) &&
      !formData.skills.includes(skill)
  ).slice(0, 5);

  const addSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
    }
    setSkillInput('');
    setShowSkillSuggestions(false);
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call the API
    router.push('/posts');
  };

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-4 py-6">
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 gap-2"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Create an Opportunity
          </h1>
          <p className="text-muted-foreground">
            Post a job, project, or find your next co-founder
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Post Type */}
          <GlassCard>
            <h2 className="font-semibold text-foreground mb-4">What type of opportunity is this?</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {postTypes.map(type => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                  className={`flex items-start gap-3 p-4 rounded-xl text-left transition-all ${
                    formData.type === type.value
                      ? 'bg-primary/10 border-2 border-primary'
                      : 'bg-secondary hover:bg-secondary/80 border-2 border-transparent'
                  }`}
                >
                  <type.icon className={`w-5 h-5 mt-0.5 ${
                    formData.type === type.value ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <div>
                    <div className="font-medium text-foreground">{type.label}</div>
                    <div className="text-sm text-muted-foreground">{type.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Basic Info */}
          <GlassCard>
            <h2 className="font-semibold text-foreground mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Title *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Senior Full-Stack Engineer for AI Startup"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the opportunity, requirements, and what makes it exciting..."
                  rows={8}
                  className="w-full px-3 py-2 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-ring resize-none"
                  required
                />
              </div>
            </div>
          </GlassCard>

          {/* Skills */}
          <GlassCard>
            <h2 className="font-semibold text-foreground mb-4">Required Skills</h2>
            <div className="relative">
              <Input
                value={skillInput}
                onChange={(e) => {
                  setSkillInput(e.target.value);
                  setShowSkillSuggestions(true);
                }}
                onFocus={() => setShowSkillSuggestions(true)}
                placeholder="Search skills..."
              />
              {showSkillSuggestions && skillInput && filteredSkills.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-lg z-10 overflow-hidden">
                  {filteredSkills.map(skill => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => addSkill(skill)}
                      className="w-full px-3 py-2 text-left text-sm hover:bg-secondary transition-colors"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {formData.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {formData.skills.map(skill => (
                  <Tag
                    key={skill}
                    variant="skill"
                    size="md"
                    removable
                    onRemove={() => removeSkill(skill)}
                  >
                    {skill}
                  </Tag>
                ))}
              </div>
            )}
          </GlassCard>

          {/* Budget */}
          <GlassCard>
            <h2 className="font-semibold text-foreground mb-4">Budget</h2>
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, budgetType: 'fixed' }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    formData.budgetType === 'fixed'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  Fixed Price
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, budgetType: 'hourly' }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    formData.budgetType === 'hourly'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  Hourly Rate
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Minimum (USD)
                  </label>
                  <Input
                    type="number"
                    value={formData.budgetMin}
                    onChange={(e) => setFormData(prev => ({ ...prev, budgetMin: e.target.value }))}
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Maximum (USD)
                  </label>
                  <Input
                    type="number"
                    value={formData.budgetMax}
                    onChange={(e) => setFormData(prev => ({ ...prev, budgetMax: e.target.value }))}
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Location */}
          <GlassCard>
            <h2 className="font-semibold text-foreground mb-4">Location & Duration</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="remote"
                  checked={formData.remote}
                  onChange={(e) => setFormData(prev => ({ ...prev, remote: e.target.checked }))}
                  className="w-4 h-4 rounded bg-secondary border-border"
                />
                <label htmlFor="remote" className="text-sm text-foreground">
                  This is a remote opportunity
                </label>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Location
                  </label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g., San Francisco, CA"
                    disabled={formData.remote}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Duration
                  </label>
                  <Input
                    value={formData.duration}
                    onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                    placeholder="e.g., 3 months, Full-time"
                  />
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Submit */}
          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Publish Opportunity
            </Button>
          </div>
        </form>
      </div>
    </PageTransition>
  );
}
