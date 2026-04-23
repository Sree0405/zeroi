'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// Premium page transition with fade and slide
export function PageTransition({ 
  children,
  className 
}: { 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5, 
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Enhanced staggered list with better timing
export function StaggeredList({ 
  children, 
  className,
  staggerDelay = 0.06,
  initialDelay = 0
}: { 
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
}) {
  return (
    <motion.div 
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: initialDelay,
            staggerChildren: staggerDelay
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

// Enhanced staggered item
export function StaggeredItem({ 
  children,
  className 
}: { 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { 
          opacity: 0, 
          y: 30,
          scale: 0.95
        },
        visible: { 
          opacity: 1, 
          y: 0,
          scale: 1,
          transition: {
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94]
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

// Fade in on scroll viewport
export function FadeInView({ 
  children, 
  className,
  delay = 0,
  direction = 'up'
}: { 
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}) {
  const directionOffsets = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 }
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directionOffsets[direction]
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0 
      }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Reveal animation for hero sections
export function HeroReveal({ 
  children,
  className 
}: { 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Scale in animation
export function ScaleIn({ 
  children,
  className,
  delay = 0
}: { 
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Floating animation wrapper
export function FloatingElement({ 
  children,
  className,
  duration = 6,
  delay = 0,
  amplitude = 20
}: { 
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  amplitude?: number;
}) {
  return (
    <motion.div
      animate={{ 
        y: [-amplitude/2, amplitude/2, -amplitude/2]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Shimmer loading skeleton
export function ShimmerSkeleton({ 
  className 
}: { 
  className?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden rounded-lg bg-secondary', className)}>
      <div className="absolute inset-0 shimmer" />
    </div>
  );
}

// Glow pulse animation
export function GlowPulse({ 
  children,
  className,
  color = 'primary'
}: { 
  children: React.ReactNode;
  className?: string;
  color?: 'primary' | 'accent';
}) {
  return (
    <motion.div
      className={cn('relative', className)}
      animate={{
        boxShadow: color === 'primary' 
          ? [
              '0 0 20px -5px oklch(0.72 0.18 195 / 0.3)',
              '0 0 40px -5px oklch(0.72 0.18 195 / 0.5)',
              '0 0 20px -5px oklch(0.72 0.18 195 / 0.3)'
            ]
          : [
              '0 0 20px -5px oklch(0.78 0.15 155 / 0.3)',
              '0 0 40px -5px oklch(0.78 0.15 155 / 0.5)',
              '0 0 20px -5px oklch(0.78 0.15 155 / 0.3)'
            ]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      {children}
    </motion.div>
  );
}
