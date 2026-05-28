import React from 'react';
import { cn } from '@/lib/utils';

interface SudarshanChakraProps {
  className?: string;
  withFeather?: boolean;
  spinning?: boolean;
}

export function SudarshanChakra({ className, withFeather = true, spinning = true }: SudarshanChakraProps) {
  return (
    <div className={cn("relative inline-flex items-center justify-center divine-glow", className)}>
      {/* The Chakra Disc */}
      <svg
        viewBox="0 0 100 100"
        className={cn(
          "w-full h-full",
          spinning && "animate-spin-slow"
        )}
      >
        <defs>
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#F59E0B', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#FBBF24', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#D97706', stopOpacity: 1 }} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer Radiant Glow Circle */}
        <circle cx="50" cy="50" r="48" fill="none" stroke="url(#gold-grad)" strokeWidth="0.5" strokeOpacity="0.3" />
        
        {/* Serrated Edges (12 Divine Spikes) */}
        {[...Array(12)].map((_, i) => (
          <path
            key={i}
            d="M 50 2 L 58 15 L 42 15 Z"
            fill="url(#gold-grad)"
            filter="url(#glow)"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}

        {/* Outer Rim */}
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="url(#gold-grad)" strokeWidth="1" strokeOpacity="0.5" />
        
        {/* Spokes (12 Spokes) */}
        {[...Array(12)].map((_, i) => (
          <line
            key={`spoke-${i}`}
            x1="50"
            y1="50"
            x2="50"
            y2="15"
            stroke="url(#gold-grad)"
            strokeWidth="1.5"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
        
        {/* Middle Filigree */}
        <circle cx="50" cy="50" r="22" fill="none" stroke="url(#gold-grad)" strokeWidth="1" strokeDasharray="2 2" />
        
        {/* Inner Hub */}
        <circle cx="50" cy="50" r="10" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <circle cx="50" cy="50" r="4" fill="url(#gold-grad)" />
      </svg>

      {/* Peacock Feather (Stylized) */}
      {withFeather && (
        <div className="absolute -top-6 -right-6 w-16 h-16 rotate-[25deg] animate-float pointer-events-none drop-shadow-[0_0_10px_rgba(6,95,70,0.5)]">
          <svg viewBox="0 0 40 60" className="w-full h-full">
            <path
              d="M 20 60 C 20 40 40 30 40 15 C 40 5 30 0 20 0 C 10 0 0 5 0 15 C 0 30 20 40 20 60"
              fill="#064e3b"
            />
            <path
              d="M 20 50 C 20 35 32 28 32 15 C 32 8 26 4 20 4 C 14 4 8 8 8 15 C 8 28 20 35 20 50"
              fill="#065f46"
              opacity="0.8"
            />
            <circle cx="20" cy="15" r="8" fill="#1e3a8a" />
            <circle cx="20" cy="15" r="4" fill="#fbbf24" />
          </svg>
        </div>
      )}
    </div>
  );
}
