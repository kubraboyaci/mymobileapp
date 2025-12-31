import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Clock, Target } from "lucide-react";
import { ScreenContainer, ExerciseCard } from "../components/AppComponents";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";

interface DiagnosisScreenProps {
  onNavigate: (screen: string) => void;
}

export function DiagnosisScreen({ onNavigate }: DiagnosisScreenProps) {
  const [exercises, setExercises] = useState([
    {
      id: 1,
      title: "Pendulum Exercise",
      description: "Gentle swinging motion to reduce stiffness",
      duration: "2 sets × 1 min",
      completed: false,
    },
    {
      id: 2,
      title: "Wall Climb",
      description: "Gradually increase range of motion",
      duration: "3 sets × 10 reps",
      completed: false,
    },
    {
      id: 3,
      title: "Doorway Stretch",
      description: "Open up chest and shoulder muscles",
      duration: "3 sets × 30 sec hold",
      completed: false,
    },
    {
      id: 4,
      title: "Resistance Band Pull",
      description: "Strengthen rotator cuff muscles",
      duration: "3 sets × 12 reps",
      completed: false,
    },
    {
      id: 5,
      title: "Sleeper Stretch",
      description: "Improve internal rotation flexibility",
      duration: "3 sets × 30 sec hold",
      completed: false,
    },
  ]);

  const toggleExercise = (id: number) => {
    setExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, completed: !ex.completed } : ex))
    );
  };

  const completedCount = exercises.filter((e) => e.completed).length;
  const totalCount = exercises.length;
  const completionPercentage = (completedCount / totalCount) * 100;

  return (
    <ScreenContainer>
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary/90 to-secondary text-primary-foreground p-6 pb-12">
          <button
            onClick={() => onNavigate("home")}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="mb-6">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-4">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm">Diagnosis Confirmed</span>
            </div>
            <h1 className="text-3xl mb-2">Rotator Cuff Strain</h1>
            <p className="text-sm opacity-90">
              Grade 2 strain of the supraspinatus muscle
            </p>
          </div>

          {/* Progress Summary */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between">
            <div>
              <div className="text-2xl font-medium mb-1">
                {completedCount}/{totalCount}
              </div>
              <div className="text-sm opacity-90">Exercises Completed</div>
            </div>
            <div className="w-16 h-16">
              <svg className="transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeDasharray={`${completionPercentage}, 100`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Treatment Plan */}
        <div className="px-6 -mt-6">
          <div className="bg-card rounded-2xl p-4 shadow-lg border border-border mb-6">
            <h3 className="text-sm font-medium text-foreground mb-3">
              Treatment Timeline
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Duration</span>
                </div>
                <div className="text-sm font-medium text-foreground">6-8 weeks</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-accent" />
                  <span className="text-xs text-muted-foreground">Frequency</span>
                </div>
                <div className="text-sm font-medium text-foreground">Daily</div>
              </div>
            </div>
          </div>

          {/* Recommended Exercises */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">Recommended Exercises</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Complete these exercises daily for optimal recovery. Check them off as you go!
            </p>

            <div className="space-y-3">
              {exercises.map((exercise, index) => (
                <motion.div
                  key={exercise.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ExerciseCard
                    {...exercise}
                    onToggle={() => toggleExercise(exercise.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 mb-6">
            <h3 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <span>⚠️</span> Important Notes
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>• Stop if you experience sharp or shooting pain</li>
              <li>• Apply ice for 15-20 minutes after exercises</li>
              <li>• Avoid overhead activities during recovery</li>
              <li>• Consult your physiotherapist if symptoms worsen</li>
            </ul>
          </div>

          {/* Action Button */}
          <Button
            onClick={() => onNavigate("home")}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl mb-6"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </ScreenContainer>
  );
}
