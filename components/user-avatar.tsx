'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface UserAvatarProps {
  src: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  status?: 'available' | 'busy' | 'unavailable';
  showStatus?: boolean;
  className?: string;
}

const sizeStyles = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
  '2xl': 'w-24 h-24'
};

const statusSizeStyles = {
  xs: 'w-2 h-2',
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
  xl: 'w-4 h-4',
  '2xl': 'w-5 h-5'
};

const statusColors = {
  available: 'bg-accent',
  busy: 'bg-chart-4',
  unavailable: 'bg-muted-foreground'
};

export function UserAvatar({
  src,
  name,
  size = 'md',
  status,
  showStatus = false,
  className
}: UserAvatarProps) {
  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'relative rounded-full overflow-hidden bg-secondary ring-2 ring-border',
          sizeStyles[size]
        )}
      >
        <Image
          src={src}
          alt={name}
          fill
          className="object-cover"
          sizes={size === '2xl' ? '96px' : size === 'xl' ? '64px' : '48px'}
        />
      </div>
      {showStatus && status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-background',
            statusSizeStyles[size],
            statusColors[status]
          )}
          title={status.charAt(0).toUpperCase() + status.slice(1)}
        />
      )}
    </div>
  );
}
