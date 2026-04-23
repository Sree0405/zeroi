'use client';

import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  variant?: 'default' | 'strong' | 'hover' | 'glow' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hoverable?: boolean;
  glowColor?: 'primary' | 'accent' | 'soft';
  animated?: boolean;
  hoverScale?: number;
  hoverLift?: number;
}

const variantStyles = {
  default: 'glass',
  strong: 'glass-strong',
  hover: 'glass-hover',
  glow: 'glass glow-primary card-glow',
  gradient: 'glass card-glow'
};

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4 md:p-5',
  lg: 'p-5 md:p-6',
  xl: 'p-6 md:p-8'
};

const glowStyles = {
  primary: 'glow-primary',
  accent: 'glow-accent',
  soft: 'glow-soft'
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  glowColor,
  animated = true,
  hoverScale = 1.02,
  hoverLift = 4,
  className,
  ...props
}, ref) => {
  const baseAnimation = animated ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }
  } : {};

  const hoverAnimation = hoverable ? {
    whileHover: { 
      y: -hoverLift, 
      scale: hoverScale,
      transition: { duration: 0.25, ease: 'easeOut' }
    },
    whileTap: { scale: 0.98 }
  } : {};

  return (
    <motion.div
      ref={ref}
      className={cn(
        'rounded-2xl relative overflow-hidden',
        variantStyles[variant],
        paddingStyles[padding],
        glowColor && glowStyles[glowColor],
        hoverable && 'cursor-pointer',
        className
      )}
      {...baseAnimation}
      {...hoverAnimation}
      {...props}
    >
      {children}
    </motion.div>
  );
});

GlassCard.displayName = 'GlassCard';

// Specialized cards for common patterns
export function StatCard({ 
  label, 
  value, 
  trend, 
  icon: Icon,
  className 
}: { 
  label: string; 
  value: string | number; 
  trend?: { value: number; positive: boolean };
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}) {
  return (
    <GlassCard 
      variant="hover" 
      hoverable 
      hoverScale={1.03}
      className={cn('group', className)}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-2xl md:text-3xl font-bold gradient-text-static">{value}</p>
          {trend && (
            <p className={cn(
              'text-xs mt-2 font-medium',
              trend.positive ? 'text-accent' : 'text-destructive'
            )}>
              {trend.positive ? '+' : ''}{trend.value}% from last month
            </p>
          )}
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        )}
      </div>
    </GlassCard>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  className
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <GlassCard 
      variant="hover" 
      padding="lg" 
      hoverable 
      hoverScale={1.04}
      hoverLift={8}
      className={cn('h-full group', className)}
    >
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-accent/20 transition-all duration-300">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </GlassCard>
  );
}
