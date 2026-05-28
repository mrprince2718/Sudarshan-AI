import React from 'react';
import { cn } from '@/lib/utils';
import { LoadingDots } from './loading-dots';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ChatBubbleProps {
  message: string;
  role: 'user' | 'model';
  isThinking?: boolean;
}

export function ChatBubble({ message, role, isThinking }: ChatBubbleProps) {
  const isUser = role === 'user';
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    if (!message) return;
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        "flex w-full mb-2 animate-fade-in group",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn(
        "flex flex-col max-w-[85%] sm:max-w-[75%]",
        isUser ? "items-end" : "items-start"
      )}>
        <div
          className={cn(
            "relative px-4 py-3 rounded-2xl text-sm md:text-base transition-all duration-200",
            isUser 
              ? "chat-bubble-user rounded-tr-none" 
              : "chat-bubble-ai rounded-tl-none border border-white/5"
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
        
        {!isUser && !isThinking && (
          <button
            onClick={copyToClipboard}
            className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-slate-300 px-2 py-1 rounded-md transition-opacity opacity-0 group-hover:opacity-100"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-green-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
