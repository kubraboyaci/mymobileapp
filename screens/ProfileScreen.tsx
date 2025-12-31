import React from "react";
import { ArrowLeft, User, Mail, Phone, Calendar, Settings, LogOut } from "lucide-react";
import { ScreenContainer } from "../components/AppComponents";
import { Button } from "../components/ui/button";

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function ProfileScreen({ onNavigate, onLogout }: ProfileScreenProps) {
  return (
    <ScreenContainer>
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-br from-secondary via-secondary/90 to-primary/70 text-secondary-foreground p-6 pb-16">
          <button
            onClick={() => onNavigate("home")}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
              <User className="w-12 h-12 text-primary" strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl mb-1">Sarah Wilson</h1>
            <p className="text-sm opacity-90">Member since Jan 2024</p>
          </div>
        </div>

        <div className="px-6 -mt-6">
          {/* Personal Info Card */}
          <div className="bg-card rounded-3xl p-6 shadow-xl border border-border mb-6">
            <h2 className="text-lg text-foreground mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm text-foreground">sarah.wilson@email.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm text-foreground">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-secondary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Date of Birth</p>
                  <p className="text-sm text-foreground">March 15, 1988</p>
                </div>
              </div>
            </div>
          </div>

          {/* Settings Section */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">Settings</h2>
            <div className="space-y-3">
              <button className="w-full bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center justify-between hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm text-foreground">Account Settings</span>
                </div>
                <span className="text-muted-foreground">›</span>
              </button>

              <button className="w-full bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center justify-between hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-lg">🔔</span>
                  <span className="text-sm text-foreground">Notifications</span>
                </div>
                <span className="text-muted-foreground">›</span>
              </button>

              <button className="w-full bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center justify-between hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-lg">🔒</span>
                  <span className="text-sm text-foreground">Privacy & Security</span>
                </div>
                <span className="text-muted-foreground">›</span>
              </button>

              <button className="w-full bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center justify-between hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-lg">❓</span>
                  <span className="text-sm text-foreground">Help & Support</span>
                </div>
                <span className="text-muted-foreground">›</span>
              </button>
            </div>
          </div>

          {/* Treatment History */}
          <div className="mb-6">
            <h2 className="text-lg text-foreground mb-4">Treatment History</h2>
            <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <div>
                    <p className="text-sm text-foreground">Rotator Cuff Strain</p>
                    <p className="text-xs text-muted-foreground mt-1">Current treatment</p>
                  </div>
                  <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-foreground">Lower Back Pain</p>
                    <p className="text-xs text-muted-foreground mt-1">Completed Aug 2024</p>
                  </div>
                  <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full h-14 border-2 border-destructive/20 text-destructive hover:bg-destructive/5 rounded-2xl mb-6 flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </Button>

          {/* App Version */}
          <div className="text-center pb-6">
            <p className="text-xs text-muted-foreground">
              PhysioApp v1.0.0
            </p>
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}
