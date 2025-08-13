import { formatNumber } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function StepVisualization({ 
  current, 
  target, 
  label, 
  variant = 'default',
  className 
}) {
  const percentage = Math.min((current / target) * 100, 100);
  const isComplete = current >= target;
  const difference = current - target;
  
  const getVariantClasses = () => {
    switch (variant) {
      case 'team-red':
        return {
          text: 'text-team-red',
          bg: 'bg-team-red',
          bgLight: 'bg-team-red/10'
        };
      case 'team-blue':
        return {
          text: 'text-team-blue',
          bg: 'bg-team-blue',
          bgLight: 'bg-team-blue/10'
        };
      default:
        return {
          text: 'text-electric',
          bg: 'bg-electric',
          bgLight: 'bg-electric/10'
        };
    }
  };

  const colors = getVariantClasses();

  const spellIcon = variant === 'team-red' ? '🔥' : variant === 'team-blue' ? '⚡' : '✨';
  const spellEffect = variant === 'team-red' ? 'animate-pulse' : variant === 'team-blue' ? 'animate-bounce' : 'animate-spin';

  return (
    <div className={cn('p-4 rounded-2xl border border-border/50 relative overflow-hidden group hover:scale-105 transition-transform duration-300', colors.bgLight, className)}>
      {/* Magical background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className={cn('text-lg', spellEffect)}>{spellIcon}</span>
          <h4 className="font-semibold text-foreground">{label}</h4>
        </div>
        <div className="flex items-center space-x-1">
          {difference > 0 ? (
            <TrendingUp className={cn('w-4 h-4 animate-bounce', colors.text)} />
          ) : difference < 0 ? (
            <TrendingDown className="w-4 h-4 text-muted-foreground" />
          ) : (
            <Minus className="w-4 h-4 text-muted-foreground" />
          )}
          <span className={cn('text-sm font-medium', difference > 0 ? colors.text : 'text-muted-foreground')}>
            {difference > 0 ? '+' : ''}{formatNumber(difference)}
          </span>
        </div>
      </div>

      {/* Magical Progress Circle */}
      <div className="relative mb-4 group-hover:scale-110 transition-transform duration-300">
        {/* Glowing ring effect */}
        <div className={cn('absolute inset-0 rounded-full blur-md opacity-50 animate-pulse', colors.bg)}></div>

        <svg className="relative w-20 h-20 mx-auto transform -rotate-90" viewBox="0 0 36 36">
          {/* Background circle */}
          <path
            className="text-muted/30"
            stroke="currentColor"
            strokeWidth="3"
            fill="transparent"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          {/* Magical progress circle */}
          <path
            className={cn(colors.text, 'drop-shadow-lg')}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={`${percentage}, 100`}
            strokeLinecap="round"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            style={{
              filter: 'drop-shadow(0 0 4px currentColor)',
              animation: isComplete ? 'pulse 2s infinite' : 'none'
            }}
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className={cn('text-lg font-bold block', colors.text)}>
              {Math.round(percentage)}%
            </span>
            <span className={cn('text-xs opacity-75', spellEffect)}>{spellIcon}</span>
          </div>
        </div>
      </div>

      {/* Magical Stats */}
      <div className="relative z-10 text-center space-y-1">
        <div className="text-xl font-black text-foreground">
          {formatNumber(current)}
        </div>
        <div className="text-xs text-muted-foreground">
          of {formatNumber(target)} spell power
        </div>
        {isComplete && (
          <div className={cn('text-xs font-semibold uppercase tracking-wide animate-pulse', colors.text)}>
            Spell Mastered! {spellIcon}
          </div>
        )}
      </div>
    </div>
  );
}
