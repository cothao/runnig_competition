import { mockAppData } from '@/lib/mockData';
import { TeamCard } from '@/components/TeamCard';
import { DailyMatchup } from '@/components/DailyMatchup';
import { StepCounter } from '@/components/StepCounter';
import { ProgressBar } from '@/components/ProgressBar';
import { StepVisualization } from '@/components/StepVisualization';
import { Activity, Calendar, TrendingUp, Users } from 'lucide-react';

export default function Index() {
  const { teams, todaysMatchup } = mockAppData;
  const [teamRed, teamBlue] = teams;

  // Calculate overall stats
  const totalTodaySteps = teams.reduce((sum, team) => sum + team.todayTotalSteps, 0);
  const redWinning = teamRed.todayTotalSteps > teamBlue.todayTotalSteps;
  const stepDifference = Math.abs(teamRed.todayTotalSteps - teamBlue.todayTotalSteps);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="bg-gradient-to-r from-electric to-primary rounded-xl sm:rounded-2xl p-2 sm:p-3">
                <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-electric-foreground" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-black text-foreground">StepVersus</h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">Team Step Challenge</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 sm:space-x-6">
              <div className="flex items-center space-x-1 sm:space-x-2 text-muted-foreground">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="font-medium text-xs sm:text-sm">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: window.innerWidth >= 640 ? 'long' : 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 sm:space-y-12">
        {/* Overall Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="sm:col-span-2 lg:col-span-4 text-center mb-2 sm:mb-4">
            <h2 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-electric to-primary bg-clip-text text-transparent mb-2">
              Today's Battle
            </h2>
            <p className="text-muted-foreground text-sm sm:text-lg">
              See which team dominates the step leaderboard
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-electric/20 rounded-xl p-2">
                <TrendingUp className="w-5 h-5 text-electric" />
              </div>
              <span className="font-semibold text-foreground">Total Steps</span>
            </div>
            <StepCounter steps={totalTodaySteps} label="Combined Today" variant="large" />
          </div>

          <div className="bg-gradient-to-br from-team-red-light/20 to-team-red/10 rounded-2xl p-6 border border-team-red/20">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-team-red/20 rounded-xl p-2">
                <Users className="w-5 h-5 text-team-red" />
              </div>
              <span className="font-semibold text-foreground">Fire Walkers</span>
            </div>
            <StepCounter steps={teamRed.todayTotalSteps} label="Team Total" variant="team-red" />
          </div>

          <div className="bg-gradient-to-br from-team-blue-light/20 to-team-blue/10 rounded-2xl p-6 border border-team-blue/20">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-team-blue/20 rounded-xl p-2">
                <Users className="w-5 h-5 text-team-blue" />
              </div>
              <span className="font-semibold text-foreground">Storm Striders</span>
            </div>
            <StepCounter steps={teamBlue.todayTotalSteps} label="Team Total" variant="team-blue" />
          </div>

          <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`rounded-xl p-2 ${redWinning ? 'bg-team-red/20' : 'bg-team-blue/20'}`}>
                <Activity className={`w-5 h-5 ${redWinning ? 'text-team-red' : 'text-team-blue'}`} />
              </div>
              <span className="font-semibold text-foreground">Leading By</span>
            </div>
            <StepCounter 
              steps={stepDifference} 
              label={`${redWinning ? 'Red Team' : 'Blue Team'} Ahead`} 
              variant={redWinning ? 'team-red' : 'team-blue'} 
            />
          </div>
        </section>

        {/* Battle Arena - Side by Side Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-h-screen lg:h-[600px] overflow-hidden">
          {/* Live Team Battle */}
          <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-border/50 relative overflow-hidden">
            {/* Epic background effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-purple-900/5 to-blue-900/10 animate-pulse"></div>
            <div className="absolute top-4 right-4 opacity-10">
              <span className="text-6xl animate-spin">⚔️</span>
            </div>

            <div className="relative z-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-red-400 via-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  ⚡ EPIC BATTLE ARENA ⚡
                </h2>
                <p className="text-muted-foreground text-lg">Live Step War in Progress</p>
                <div className="flex justify-center space-x-1 mt-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full animate-ping"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>

              <ProgressBar
                value1={teamRed.todayTotalSteps}
                value2={teamBlue.todayTotalSteps}
                label1="Fire Walkers"
                label2="Storm Striders"
                color1="red"
                color2="blue"
                animated={true}
              />
            </div>
          </div>

          {/* Daily Matchup */}
          <div>
            <DailyMatchup matchup={todaysMatchup} />
          </div>
        </section>

        {/* Team Comparison */}
        <section>
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-foreground mb-2">Team Leaderboards</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">
              Detailed breakdown of each team's performance
            </p>
          </div>
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
            <TeamCard team={teamRed} />
            <TeamCard team={teamBlue} />
          </div>
        </section>

        {/* Footer Stats */}
        <section className="bg-gradient-to-r from-card/50 to-card/30 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-border/50">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Competition Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-electric mb-2">
                  {teams.reduce((sum, team) => sum + team.users.length, 0)}
                </div>
                <div className="text-muted-foreground text-sm sm:text-base">Active Competitors</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-electric mb-2">
                  {Math.round((teams[0].weeklyTotalSteps + teams[1].weeklyTotalSteps) / 7).toLocaleString()}
                </div>
                <div className="text-muted-foreground text-sm sm:text-base">Daily Average Steps</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-electric mb-2">
                  {(teams[0].totalSteps + teams[1].totalSteps / 1000000).toFixed(1)}M
                </div>
                <div className="text-muted-foreground text-sm sm:text-base">Total Steps Taken</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
