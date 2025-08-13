import { cn } from '@/lib/utils';

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-base',
  xl: 'w-24 h-24 text-xl'
};

export function UserAvatar({ user, size = 'md', className }) {
  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br from-electric to-primary flex items-center justify-center font-bold text-electric-foreground shadow-lg',
        sizeClasses[size],
        className
      )}
    >
      {user.avatar || user.name.split(' ').map(n => n[0]).join('')}
    </div>
  );
}
