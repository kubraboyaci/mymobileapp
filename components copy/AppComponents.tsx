import React from "react";
import { User, Mail, Lock, Activity, Home, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { CircularProgress } from "./CircularProgress";

interface BottomNavProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

export function BottomNav({ activeScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "symptom", icon: Activity, label: "Symptoms" },
    { id: "progress", icon: TrendingUp, label: "Progress" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface ScreenContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function ScreenContainer({ children, className = "" }: ScreenContainerProps) {
  return (
    <div className={`min-h-screen bg-background pb-20 ${className}`}>
      <div className="max-w-md mx-auto">{children}</div>
    </div>
  );
}

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color?: string;
}

export function StatsCard({ icon, label, value, color = "primary" }: StatsCardProps) {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full bg-${color}/10 flex items-center justify-center text-${color}`}>
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-xl font-medium text-foreground">{value}</span>
      </div>
    </div>
  );
}

interface ExerciseCardProps {
  title: string;
  description: string;
  duration?: string;
  completed?: boolean;
  onToggle?: () => void;
}

export function ExerciseCard({
  title,
  description,
  duration,
  completed = false,
  onToggle,
}: ExerciseCardProps) {
  return (
    <div
      className="bg-card rounded-2xl p-4 shadow-sm border border-border"
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <button
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mt-1 ${
            completed
              ? "bg-accent border-accent"
              : "border-muted-foreground/30"
          }`}
        >
          {completed && (
            <svg
              className="w-4 h-4 text-accent-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>
        <div className="flex-1">
          <h4 className={completed ? "line-through text-muted-foreground" : "text-foreground"}>
            {title}
          </h4>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
          {duration && (
            <span className="text-xs text-primary mt-2 inline-block">
              {duration}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
