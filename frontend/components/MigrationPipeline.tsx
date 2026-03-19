"use client";

import { useMigrationStore, MigrationStep } from "@/store/useMigrationStore";
import { Check, CircleDashed } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS: { id: MigrationStep; label: string }[] = [
  { id: 'upload', label: 'Upload Files' },
  { id: 'analyze', label: 'Analyze Schema' },
  { id: 'map', label: 'Map XML Structure' },
  { id: 'validate', label: 'Run Validation' },
  { id: 'fix', label: 'Fix Errors' },
  { id: 'completed', label: 'Completed' },
];

export function MigrationPipeline() {
  const currentStep = useMigrationStore((state) => state.currentStep);
  const currentIndex = STEPS.findIndex(s => s.id === currentStep);

  return (
    <div className="w-full py-6 pb-12">
      <div className="flex items-center justify-between relative max-w-[90%] mx-auto">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-1000 ease-in-out" 
            style={{ width: `${(Math.max(0, currentIndex) / (STEPS.length - 1)) * 100}%` }}
          />
        </div>

        {STEPS.map((step, idx) => {
          const isCompleted = idx < currentIndex || currentStep === 'completed';
          const isCurrent = idx === currentIndex && currentStep !== 'completed';

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2 group">
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 bg-background",
                  isCompleted ? "border-primary bg-primary/20 text-primary shadow-[0_0_15px_rgba(var(--primary),0.5)]" :
                  isCurrent ? "border-primary text-primary animate-pulse" :
                  "border-border text-muted-foreground"
                )}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <CircleDashed className={cn("w-5 h-5", isCurrent && "animate-[spin_3s_linear_infinite]")} />}
              </div>
              <span className={cn(
                "text-[11px] uppercase tracking-wider font-semibold absolute top-14 whitespace-nowrap transition-colors",
                isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"
              )}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
