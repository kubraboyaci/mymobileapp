import React from "react";
import { Activity, Calendar, Target, Zap } from "lucide-react";
import { ScreenContainer, StatsCard, ExerciseCard } from "../components/AppComponents";
import { CircularProgress } from "../components/CircularProgress";
import { motion } from "motion/react";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const exercises = [
    {
      id: 1,
      title: "Shoulder Rotation Stretch",
      description: "Gentle rotations to improve mobility",
      duration: "5 min",
      completed: true,
    },
    {
      id: 2,
      title: "Wall Push-ups",
      description: "Strengthen chest and shoulder muscles",
      duration: "3 sets × 10 reps",
      completed: true,
    },
    {
      id: 3,
      title: "Arm Raises",
      description: "Lateral and frontal arm movements",
      duration: "3 sets × 12 reps",
      completed: false,
    },
  ];

  const completedToday = exercises.filter((e) => e.completed).length;
  const totalExercises = exercises.length;
  const completionPercentage = (completedToday / totalExercises) * 100;

  return (
    <ScreenContainer>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary/90 to-secondary text-primary-foreground rounded-b-3xl p-6 pb-12">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-sm opacity-90 mb-1">Good Morning</h2>
              <h1 className="text-2xl">Sarah Wilson</h1>
            </div>
            <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl">👋</span>
            </button>
          </div>

          {/* Progress Circle */}
          <div className="flex justify-center -mb-20">
            <div className="bg-card rounded-3xl p-6 shadow-xl">
              <CircularProgress
                percentage={completionPercentage}
                size={160}
                label="completed"
                sublabel="Today's Progress"
              />
            </div>
          </div>
        </div>

        {/* Daily Goal Card */}
        <div className="px-6 mt-24 mb-6">
          <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Target className="w-6 h-6 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm text-foreground mb-1">Today's Goal</h3>
              <p className="text-xs text-muted-foreground">
                Complete {totalExercises} exercises for optimal recovery
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="px-6 mb-6">
          <h2 className="text-lg mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            <StatsCard
              icon={<Calendar className="w-6 h-6" />}
              label="Streak"
              value="7 days"
              color="primary"
            />
            <StatsCard
              icon={<Zap className="w-6 h-6" />}
              label="Sessions"
              value="24"
              color="accent"
            />
          </div>
        </div>

        {/* Today's Exercises */}
        <div className="px-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg">Today's Exercises</h2>
            <span className="text-sm text-muted-foreground">
              {completedToday}/{totalExercises}
            </span>
          </div>
          <div className="space-y-3">
            {exercises.map((exercise, index) => (
              <motion.div
                key={exercise.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ExerciseCard {...exercise} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-6 mb-6">
          <h2 className="text-lg mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate("symptom")}
              className="bg-card border border-border rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-primary transition-colors"
            >
              <Activity className="w-8 h-8 text-primary" />
              <span className="text-sm text-foreground">Log Symptoms</span>
            </button>
            <button
              onClick={() => onNavigate("progress")}
              className="bg-card border border-border rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-primary transition-colors"
            >
              <Target className="w-8 h-8 text-accent" />
              <span className="text-sm text-foreground">View Progress</span>
            </button>
          </div>
        </div>
      </motion.div>
    </ScreenContainer>
  );
}
