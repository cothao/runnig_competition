import { UserAvatar } from './UserAvatar';
import { StepCounter } from './StepCounter';
import { cn } from '@/lib/utils';

export function TeamCard({ team, className }) {
  const teamColorClasses = team.color === 'red' 
    ? 'border-team-red/20 bg-team-red-light/5' 
    : 'border-team-blue/20 bg-team-blue-light/5';

  return (
    <div className={cn(
      'rounded-2xl border-2 p-4 sm:p-6 backdrop-blur-sm',
      teamColorClasses,
      className
    )}>
      {/* Team header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-2 sm:space-y-0">
        <h3 className={cn(
          'text-xl sm:text-2xl font-bold',
          team.color === 'red' ? 'text-team-red' : 'text-team-blue'
        )}>
          {team.name}
        </h3>
        <div className={cn(
          'px-3 py-1 rounded-full text-xs sm:text-sm font-semibold self-start sm:self-auto',
          team.color === 'red' 
            ? 'bg-team-red/10 text-team-red' 
            : 'bg-team-blue/10 text-team-blue'
        )}>
          {team.users.length} members
        </div>
      </div>

      {/* Team stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <StepCounter 
          steps={team.todayTotalSteps} 
          label="Today" 
          variant={team.color === 'red' ? 'team-red' : 'team-blue'}
        />
        <StepCounter 
          steps={team.weeklyTotalSteps} 
          label="This Week" 
        />
        <StepCounter 
          steps={team.totalSteps} 
          label="All Time" 
        />
      </div>

      {/* Team members */}
      <div className="space-y-3">
        <h4 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Team Members
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          {team.users.map((user) => (
            <div key={user.id} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-xl bg-card/50">
              <UserAvatar user={user} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-xs sm:text-sm truncate">{user.name}</div>
                <div className="text-xs text-muted-foreground">
                  {user.todaySteps.toLocaleString()} steps
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
