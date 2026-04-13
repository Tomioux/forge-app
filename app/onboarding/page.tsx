"use client";

import { useState } from "react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { StepWelcome } from "@/components/onboarding/StepWelcome";
import { StepProfile } from "@/components/onboarding/StepProfile";
import { StepGoal } from "@/components/onboarding/StepGoal";
import { StepLevel } from "@/components/onboarding/StepLevel";
import { StepFrequency } from "@/components/onboarding/StepFrequency";
import { StepDuration } from "@/components/onboarding/StepDuration";
import { StepEquipment } from "@/components/onboarding/StepEquipment";
import { StepInjuries } from "@/components/onboarding/StepInjuries";
import { StepSummary } from "@/components/onboarding/StepSummary";
import { AuthModal } from "@/components/onboarding/AuthModal";
import { INITIAL_ONBOARDING_DATA, type OnboardingData } from "@/types/user";

const TOTAL_STEPS = 9;
const STORAGE_KEY = "forge_pending_onboarding";

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<OnboardingData>(INITIAL_ONBOARDING_DATA);
  const [showAuth, setShowAuth] = useState(false);

  const handleUpdate = (fields: Partial<OnboardingData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const goNext = () => {
    if (currentStep < TOTAL_STEPS - 1) setCurrentStep((s) => s + 1);
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  const handleShowAuth = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    setShowAuth(true);
  };

  const stepProps = {
    data: formData,
    onUpdate: handleUpdate,
    onNext: goNext,
    onBack: currentStep > 0 ? goBack : undefined,
    onShowAuth: handleShowAuth,
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--bg)]/80 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[520px] mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="text-lg font-black tracking-tight">
            FORGE
          </a>
          <ThemeToggle />
        </div>
      </header>

      {/* Progress */}
      {currentStep > 0 && (
        <div className="max-w-[520px] mx-auto w-full px-6 pt-6">
          <ProgressBar currentStep={currentStep - 1} totalSteps={TOTAL_STEPS - 1} />
        </div>
      )}

      {/* Content */}
      <main className="flex-1 max-w-[520px] mx-auto w-full px-6 py-8">
        {currentStep === 0 && <StepWelcome onNext={goNext} />}
        {currentStep === 1 && <StepProfile {...stepProps} />}
        {currentStep === 2 && <StepGoal {...stepProps} />}
        {currentStep === 3 && <StepLevel {...stepProps} />}
        {currentStep === 4 && <StepFrequency {...stepProps} />}
        {currentStep === 5 && <StepDuration {...stepProps} />}
        {currentStep === 6 && <StepEquipment {...stepProps} />}
        {currentStep === 7 && <StepInjuries {...stepProps} />}
        {currentStep === 8 && <StepSummary {...stepProps} />}
      </main>

      {/* Modal auth */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
