import React from "react";
import { ArrowLeft, Calendar, TrendingUp, Award, Activity } from "lucide-react";
import { ScreenContainer, StatsCard } from "../components/AppComponents";
import { CircularProgress } from "../components/CircularProgress";
import { motion } from "motion/react";

interface ProgressScreenProps {
  onNavigate: (screen: string) => void;
}

export function ProgressScreen({ onNavigate }: ProgressScreenProps) {
  const weeklyData = [
    { day: "Mon", completion: 100 },
    { day: "Tue", completion: 85 },
    { day: "Wed", completion: 100 },
    { day: "Thu", completion: 70 },
    { day: "Fri", completion: 100 },
    { day: "Sat", completion: 90 },
    { day: "Sun", completion: 65 },
  ];

  const overallProgress = 68;
  const averageCompletion = 87;
  const totalSessions = 24;
  const streak = 7;

  return (
    <ScreenContainer>
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-br from-accent via-accent/90 to-primary/70 text-accent-foreground p-6 pb-12">
          <button
            onClick={() => onNavigate("home")}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-3xl mb-2">Your Progress</h1>
          <p className="text-sm opacity-90">
            Track your recovery journey over time
          </p>
        </div>

        <div className="px-6 -mt-6">
          {/* Overall Progress Card */}
          <div className="bg-card rounded-3xl p-6 shadow-xl border border-border mb-6">
            <div className="flex justify-center mb-4">
              <CircularProgress
                percentage={overallProgress}
                size={140}
                label="overall"
                sublabel="Treatment Completion"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-xl font-medium text-foreground">{totalSessions}</div>
                <div className="text-xs text-muted-foreground mt-1">Sessions</div>
              </div>
              <div className="text-center border-x border-border">
                <div className="text-xl font-medium text-foreground">{averageCompletion}%</div>
                <div className="text-xs text-muted-foreground mt-1">Avg Rate</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-medium text-foreground">{streak} days</div>
                <div className="text-xs text-muted-foreground mt-1">Streak</div>
              </div>
            </div>
          </div>

          {/* Weekly Activity */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">This Week</h2>
            <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
              <div className="flex justify-between items-end gap-2 h-32 mb-3">
                {weeklyData.map((data, index) => (
                  <motion.div
                    key={data.day}
                    initial={{ height: 0 }}
                    animate={{ height: `${data.completion}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex-1 bg-primary/20 rounded-t-lg relative"
                    style={{ height: `${data.completion}%` }}
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all"
                      style={{ height: "100%" }}
                    />
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between">
                {weeklyData.map((data) => (
                  <div key={data.day} className="flex-1 text-center">
                    <span className="text-xs text-muted-foreground">{data.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">Performance Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <StatsCard
                icon={<Calendar className="w-6 h-6" />}
                label="Best Streak"
                value="12 days"
                color="primary"
              />
              <StatsCard
                icon={<TrendingUp className="w-6 h-6" />}
                label="Improvement"
                value="+24%"
                color="accent"
              />
              <StatsCard
                icon={<Award className="w-6 h-6" />}
                label="Achievements"
                value="8"
                color="secondary"
              />
              <StatsCard
                icon={<Activity className="w-6 h-6" />}
                label="Total Time"
                value="12.5 hrs"
                color="primary"
              />
            </div>
          </div>

          {/* Recent Milestones */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">Recent Milestones</h2>
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm text-foreground">Week Warrior</h4>
                  <p className="text-xs text-muted-foreground">
                    Completed 7 consecutive days
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">Today</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm text-foreground">Progress Boost</h4>
                  <p className="text-xs text-muted-foreground">
                    Reached 50% completion
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">3 days ago</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm text-foreground">First Milestone</h4>
                  <p className="text-xs text-muted-foreground">
                    Completed first week
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">1 week ago</span>
              </motion.div>
            </div>
          </div>

          {/* Symptom Log */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">Symptom Log</h2>
            <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">Pain Level Trend</span>
                <span className="text-xs text-accent">↓ Decreasing</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-16">Week 1</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-destructive rounded-full" style={{ width: "80%" }} />
                  </div>
                  <span className="text-xs font-medium text-foreground w-8">8/10</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-16">Week 2</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "60%" }} />
                  </div>
                  <span className="text-xs font-medium text-foreground w-8">6/10</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-16">Week 3</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: "40%" }} />
                  </div>
                  <span className="text-xs font-medium text-foreground w-8">4/10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}
