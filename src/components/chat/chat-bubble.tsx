import React from 'react';
import { cn } from '@/lib/utils';
import { LoadingDots } from './loading-dots';

interface ChatBubbleProps {
  message: string;
  role: 'user' | 'model';
  isThinking?: boolean;
}

export function ChatBubble({ message, role, isThinking }: ChatBubbleProps) {
  const isUser = role === 'user';

  return (
    <div
      className={cn(
        "flex w-full mb-4 animate-fade-in",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] px-4 py-3 rounded-2xl text-sm md:text-base shadow-sm",
          isUser 
            ? "chat-bubble-user rounded-tr-none" 
            : "chat-bubble-ai rounded-tl-none"
        )}
      >
        {isThinking ? (
          <LoadingDots />
        ) : (
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}