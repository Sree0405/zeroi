'use client';

import type { Skill } from '@/types';
import { skillLevelColors, skillLevelLabels } from '@/data/skills';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  skill: Skill;
  showLevel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-sm'
};

export function SkillBadge({
  skill,
  showLevel = true,
  size = 'md',
  className
}: SkillBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        skillLevelColors[skill.level],
        sizeStyles[size],
        className
      )}
    >
      {skill.name}
      {showLevel && (
        <span className="opacity-70 text-[10px] uppercase">
          {skillLevelLabels[skill.level].slice(0, 3)}
        </span>
      )}
    </span>
  );
}

// Skill level progress bar
interface SkillProgressProps {
  skill: Skill;
  className?: string;
}

const levelProgress = {
  beginner: 25,
  intermediate: 50,
  advanced: 75,
  expert: 100
};

export function SkillProgress({ skill, className }: SkillProgressProps) {
  const progress = levelProgress[skill.level];

  return (
    <div className={cn('space-y-1', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{skill.name}</span>
        <span className="text-muted-foreground text-xs">
          {skillLevelLabels[skill.level]}
        </span>
      </div>
      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            skill.level === 'expert' && 'bg-accent',
            skill.level === 'advanced' && 'bg-chart-1',
            skill.level === 'intermediate' && 'bg-chart-4',
            skill.level === 'beginner' && 'bg-muted-foreground'
          )}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
