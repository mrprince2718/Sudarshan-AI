import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Cpu, Sparkles, Database, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThinkingProcessProps {
  isLoading: boolean;
}

export function ThinkingProcess({ isLoading }: ThinkingProcessProps) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { text: "Aligning Cosmic Frequencies...", icon: Sparkles },
    { text: "Analyzing Universal Metadata...", icon: Database },
    { text: "Manifesting Divine Truth...", icon: Layers },
    { text: "Sudarshan Chakra Spinning...", icon: Cpu },
  ];

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % steps.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="w-full max-w-md mx-auto mb-4 animate-fade-in-scale">
      <div className="bg-[#111827] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <button
          onClick={() => setIsMinimized(!isMinimized)}
          className="w-full px-4 py-2 flex items-center justify-between bg-white/5 hover:bg-white/10 transition-colors text-[10px] font-bold uppercase tracking-widest text-primary"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Divine Computation Process
          </span>
          {isMinimized ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>
        
        {!isMinimized && (
          <div className="p-4 space-y-3">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === currentStep;
              return (
                <div 
                  key={idx} 
                  className={cn(
                    "flex items-center gap-3 transition-all duration-500",
                    isActive ? "opacity-100 translate-x-1" : "opacity-30"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive && "text-primary")} />
                  <span className="text-xs font-medium text-slate-300">
                    {step.text}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
