import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ScreenContainer } from "../components/AppComponents";
import { Button } from "../components/ui/button";
import { Slider } from "../components/ui/slider";
import { Textarea } from "../components/ui/textarea";
import { motion, AnimatePresence } from "motion/react";

interface SymptomInputScreenProps {
  onNavigate: (screen: string) => void;
}

export function SymptomInputScreen({ onNavigate }: SymptomInputScreenProps) {
  const [step, setStep] = useState(1);
  const [hasDiagnosis, setHasDiagnosis] = useState<boolean | null>(null);
  const [selectedBodyPart, setSelectedBodyPart] = useState<string>("");
  const [painIntensity, setPainIntensity] = useState([5]);
  const [symptomDescription, setSymptomDescription] = useState("");

  const bodyParts = [
    "Head & Neck",
    "Shoulders",
    "Upper Back",
    "Lower Back",
    "Arms & Elbows",
    "Wrists & Hands",
    "Hips",
    "Knees",
    "Ankles & Feet",
  ];

  const handleNext = () => {
    if (step === 1 && hasDiagnosis !== null) {
      if (hasDiagnosis) {
        onNavigate("diagnosis");
      } else {
        setStep(2);
      }
    } else if (step === 2 && selectedBodyPart) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4 && symptomDescription.trim()) {
      // Submit symptoms
      onNavigate("home");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onNavigate("home");
    }
  };

  const canProceed =
    (step === 1 && hasDiagnosis !== null) ||
    (step === 2 && selectedBodyPart) ||
    step === 3 ||
    (step === 4 && symptomDescription.trim());

  return (
    <ScreenContainer>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="bg-primary/5 p-6 pb-8">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={handleBack}
              className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl text-foreground">Symptom Input</h1>
              <p className="text-sm text-muted-foreground">
                Step {step} of {hasDiagnosis === false ? "4" : "1"}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{
                width: hasDiagnosis === false ? `${(step / 4) * 100}%` : "100%",
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl text-foreground mb-2">
                  Do you have a diagnosis?
                </h2>
                <p className="text-muted-foreground mb-8">
                  This helps us provide more accurate recommendations
                </p>

                <div className="space-y-4">
                  <button
                    onClick={() => setHasDiagnosis(true)}
                    className={`w-full p-6 rounded-2xl border-2 transition-all ${
                      hasDiagnosis === true
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card"
                    }`}
                  >
                    <div className="text-left">
                      <h3 className="text-lg text-foreground mb-1">
                        Yes, I have a diagnosis
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        I've been diagnosed by a healthcare professional
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => setHasDiagnosis(false)}
                    className={`w-full p-6 rounded-2xl border-2 transition-all ${
                      hasDiagnosis === false
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card"
                    }`}
                  >
                    <div className="text-left">
                      <h3 className="text-lg text-foreground mb-1">
                        No diagnosis yet
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        I'm experiencing symptoms but haven't been diagnosed
                      </p>
                    </div>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl text-foreground mb-2">
                  Where is your pain?
                </h2>
                <p className="text-muted-foreground mb-8">
                  Select the body area that's bothering you
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {bodyParts.map((part) => (
                    <button
                      key={part}
                      onClick={() => setSelectedBodyPart(part)}
                      className={`p-4 rounded-2xl border-2 transition-all ${
                        selectedBodyPart === part
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card"
                      }`}
                    >
                      <span className="text-sm text-foreground">{part}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl text-foreground mb-2">
                  Pain intensity
                </h2>
                <p className="text-muted-foreground mb-8">
                  Rate your pain level from 0 (no pain) to 10 (worst pain)
                </p>

                <div className="bg-card rounded-3xl p-8 border border-border">
                  <div className="text-center mb-8">
                    <div className="text-6xl font-medium text-primary mb-2">
                      {painIntensity[0]}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {painIntensity[0] <= 3 && "Mild Pain"}
                      {painIntensity[0] > 3 && painIntensity[0] <= 6 && "Moderate Pain"}
                      {painIntensity[0] > 6 && "Severe Pain"}
                    </div>
                  </div>

                  <Slider
                    value={painIntensity}
                    onValueChange={setPainIntensity}
                    max={10}
                    step={1}
                    className="mb-4"
                  />

                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0 - No pain</span>
                    <span>10 - Worst pain</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl text-foreground mb-2">
                  Describe your symptoms
                </h2>
                <p className="text-muted-foreground mb-8">
                  Help us understand what you're experiencing
                </p>

                <Textarea
                  value={symptomDescription}
                  onChange={(e) => setSymptomDescription(e.target.value)}
                  placeholder="Describe your symptoms, when they started, and any activities that make them better or worse..."
                  className="min-h-[200px] bg-input-background border-border rounded-2xl p-4 resize-none"
                />

                <div className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
                  <p className="text-xs text-muted-foreground">
                    💡 <span className="font-medium">Tip:</span> Include details about when the pain occurs, how long it lasts, and what movements trigger it.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Button */}
        <div className="p-6 bg-card border-t border-border">
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {step === 4 ? "Submit" : "Continue"}
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </ScreenContainer>
  );
}
