import { formatNumber } from '@/lib/mockData';
import { cn } from '@/lib/utils';

export function StepCounter({ steps, label, variant = 'default', className }) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'large':
        return 'text-4xl font-black';
      case 'team-red':
        return 'text-2xl font-bold text-team-red';
      case 'team-blue':
        return 'text-2xl font-bold text-team-blue';
      default:
        return 'text-xl font-semibold';
    }
  };

  return (
    <div className={cn('text-center', className)}>
      <div className={cn('text-foreground', getVariantClasses())}>
        {formatNumber(steps)}
      </div>
      <div className="text-muted-foreground text-sm font-medium mt-1">
        {label}
      </div>
    </div>
  );
}
