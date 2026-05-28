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
      }, 1800);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="w-full max-w-md mx-auto mb-6 animate-fade-in-scale">
      <div className="bg-[#0c0e14] border border-primary/20 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
        <button
          onClick={() => setIsMinimized(!isMinimized)}
          className="w-full px-5 py-3 flex items-center justify-between bg-primary/5 hover:bg-primary/10 transition-colors text-[10px] font-black uppercase tracking-[0.2em] text-primary"
        >
          <span className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Divine Computation Process
          </span>
          {isMinimized ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>
        
        {!isMinimized && (
          <div className="p-5 space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === currentStep;
              return (
                <div 
                  key={idx} 
                  className={cn(
                    "flex items-center gap-4 transition-all duration-700",
                    isActive ? "opacity-100 translate-x-2 text-primary" : "opacity-20"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive && "animate-pulse")} />
                  <span className="text-xs font-bold tracking-wide">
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
