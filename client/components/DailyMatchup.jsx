import { UserAvatar } from './UserAvatar';
import { StepCounter } from './StepCounter';
import { cn } from '@/lib/utils';
import { Trophy, Zap } from 'lucide-react';

export function DailyMatchup({ matchup, className }) {
  const winner = matchup.winner;
  const isTeam1Winner = winner === matchup.team1User.id;
  const isTeam2Winner = winner === matchup.team2User.id;
  const isTie = matchup.team1Steps === matchup.team2Steps;

  return (
    <div className={cn(
      'relative rounded-3xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-border/50 p-6 sm:p-8 overflow-hidden',
      className
    )}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric/5 to-primary/5"></div>
      <div className="absolute top-4 right-4 opacity-10">
        <Zap className="w-24 h-24" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-electric to-primary bg-clip-text text-transparent mb-2">
            TODAY'S MATCHUP
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm">
            {new Date(matchup.date).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* VS Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
          {/* Team 1 User */}
          <div className="flex-1 text-center">
            <div className="relative group">
              {/* Large Team Member Image */}
              <div className={cn(
                'relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-105',
                isTeam1Winner && 'ring-4 ring-team-red ring-offset-4 ring-offset-background'
              )}>
                <div className="absolute inset-0 bg-gradient-to-br from-team-red via-red-500 to-orange-600"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl sm:text-5xl font-black text-white drop-shadow-lg">
                    {matchup.team1User.avatar || matchup.team1User.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                {/* Flame Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-500/30 to-transparent animate-pulse"></div>
              </div>

              {isTeam1Winner && (
                <div className="absolute -top-2 -right-2 bg-team-red text-team-red-foreground rounded-full p-2 shadow-lg animate-bounce">
                  <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">{matchup.team1User.name}</h3>
            <div className={cn(
              'inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold',
              'bg-team-red/10 text-team-red'
            )}>
              🔥 Fire Walkers
            </div>
            <div className="mt-3">
              <StepCounter
                steps={matchup.team1Steps}
                label="Steps Today"
                variant="team-red"
              />
            </div>
          </div>

          {/* VS Badge */}
          <div className="px-4 lg:px-8 order-first lg:order-none">
            <div className="bg-gradient-to-r from-electric to-primary text-electric-foreground rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center font-black text-xl sm:text-2xl shadow-lg animate-pulse">
              ⚡
            </div>
          </div>

          {/* Team 2 User */}
          <div className="flex-1 text-center">
            <div className="relative group">
              {/* Large Team Member Image */}
              <div className={cn(
                'relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-105',
                isTeam2Winner && 'ring-4 ring-team-blue ring-offset-4 ring-offset-background'
              )}>
                <div className="absolute inset-0 bg-gradient-to-br from-team-blue via-blue-500 to-cyan-600"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl sm:text-5xl font-black text-white drop-shadow-lg">
                    {matchup.team2User.avatar || matchup.team2User.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                {/* Lightning Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/30 to-transparent animate-pulse"></div>
              </div>

              {isTeam2Winner && (
                <div className="absolute -top-2 -right-2 bg-team-blue text-team-blue-foreground rounded-full p-2 shadow-lg animate-bounce">
                  <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">{matchup.team2User.name}</h3>
            <div className={cn(
              'inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold',
              'bg-team-blue/10 text-team-blue'
            )}>
              ⛈️ Storm Striders
            </div>
            <div className="mt-3">
              <StepCounter
                steps={matchup.team2Steps}
                label="Steps Today"
                variant="team-blue"
              />
            </div>
          </div>
        </div>

        {/* Winner announcement */}
        {winner && !isTie && (
          <div className="text-center mt-8 p-4 rounded-2xl bg-gradient-to-r from-electric/20 to-primary/20">
            <div className="flex items-center justify-center space-x-2 text-electric font-bold text-lg">
              <Trophy className="w-6 h-6" />
              <span>
                {isTeam1Winner ? matchup.team1User.name : matchup.team2User.name} wins today!
              </span>
            </div>
          </div>
        )}

        {isTie && (
          <div className="text-center mt-8 p-4 rounded-2xl bg-muted/50">
            <div className="text-muted-foreground font-medium">
              It's a tie! Both champions crushed it today 🔥
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
