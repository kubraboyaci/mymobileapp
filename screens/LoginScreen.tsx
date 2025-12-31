import React, { useState } from "react";
import { Mail, Lock, Heart } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { motion } from "motion/react";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-secondary/5 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-3xl p-8 shadow-xl border border-border">
          {/* Logo/Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Heart className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-medium text-foreground mb-2">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">
              Your recovery journey continues here
            </p>
          </div>

          {/* Email Input */}
          <div className="mb-4">
            <label className="block text-sm text-muted-foreground mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 h-14 bg-input-background border-border rounded-2xl"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <label className="block text-sm text-muted-foreground mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 h-14 bg-input-background border-border rounded-2xl"
              />
            </div>
          </div>

          {/* Login Button */}
          <Button
            onClick={onLogin}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl mb-4"
          >
            Login
          </Button>

          {/* Sign Up Link */}
          <div className="text-center">
            <span className="text-sm text-muted-foreground">
              Don't have an account?{" "}
            </span>
            <button className="text-sm text-primary font-medium">
              Sign Up
            </button>
          </div>

          {/* Forgot Password */}
          <div className="text-center mt-4">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Forgot Password?
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
