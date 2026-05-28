import React from 'react';
import { cn } from '@/lib/utils';

interface SudarshanChakraProps {
  className?: string;
  withFeather?: boolean;
  spinning?: boolean;
}

export function SudarshanChakra({ className, withFeather = true, spinning = true }: SudarshanChakraProps) {
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      {/* The Chakra Disc */}
      <svg
        viewBox="0 0 100 100"
        className={cn(
          "w-full h-full text-primary drop-shadow-[0_0_15px_rgba(37,99,235,0.5)]",
          spinning && "animate-spin-slow"
        )}
      >
        <defs>
          <linearGradient id="chakra-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#1e40af', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        
        {/* Inner Hub */}
        <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="4" fill="currentColor" />
        
        {/* Spokes and Outer Rim */}
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        
        {/* Serrated Edges (12 Spikes) */}
        {[...Array(12)].map((_, i) => (
          <path
            key={i}
            d="M 50 10 L 55 18 L 45 18 Z"
            fill="currentColor"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
        
        {/* Elegant Inner Filigree */}
        <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      </svg>

      {/* Peacock Feather (Stylized) */}
      {withFeather && (
        <div className="absolute -top-4 -right-4 w-12 h-12 rotate-[15deg] animate-float pointer-events-none">
          <svg viewBox="0 0 40 60" className="w-full h-full">
            <path
              d="M 20 60 C 20 40 40 30 40 15 C 40 5 30 0 20 0 C 10 0 0 5 0 15 C 0 30 20 40 20 60"
              fill="#065f46"
            />
            <circle cx="20" cy="15" r="8" fill="#1e3a8a" />
            <circle cx="20" cy="15" r="4" fill="#fbbf24" />
          </svg>
        </div>
      )}
    </div>
  );
}
