import React from 'react';
import { cn } from '@/lib/utils';
import { SudarshanChakra } from './sudarshan-chakra';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ChatBubbleProps {
  message: string;
  role: 'user' | 'model';
}

export function ChatBubble({ message, role }: ChatBubbleProps) {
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
        "flex w-full mb-6 animate-fade-in-scale group",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn(
        "flex gap-4 max-w-[90%] sm:max-w-[80%]",
        isUser ? "flex-row-reverse" : "flex-row"
      )}>
        {!isUser && (
          <div className="hidden sm:flex mt-2">
            <SudarshanChakra className="w-8 h-8" withFeather={false} spinning={false} />
          </div>
        )}
        
        <div className={cn(
          "flex flex-col",
          isUser ? "items-end" : "items-start"
        )}>
          <div
            className={cn(
              "relative px-6 py-4 rounded-[2rem] text-sm md:text-base leading-relaxed transition-all duration-300",
              isUser 
                ? "chat-bubble-user rounded-tr-none" 
                : "chat-bubble-ai rounded-tl-none"
            )}
          >
            <div className="whitespace-pre-wrap break-words">
              {message}
            </div>
          </div>
          
          {!isUser && (
            <div className="mt-2 flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
              >
                {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Captured' : 'Capture Wisdom'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
