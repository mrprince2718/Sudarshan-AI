import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  return (
    <div className="relative">
      <form 
        onSubmit={handleSubmit} 
        className="relative group bg-[#0c0e14]/80 backdrop-blur-2xl border border-primary/20 rounded-[2.5rem] p-2 pr-3 flex gap-3 items-end transition-all duration-500 focus-within:border-primary/50 focus-within:shadow-[0_0_30px_rgba(251,191,36,0.1)]"
      >
        <div className="relative flex-1">
          <Textarea
            ref={textareaRef}
            placeholder="Seek wisdom from the Disc..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="min-h-[56px] max-h-[150px] resize-none bg-transparent border-none text-white focus-visible:ring-0 focus-visible:ring-offset-0 px-6 py-4 rounded-3xl placeholder:text-slate-600 placeholder:font-medium text-base"
          />
        </div>
        <Button 
          type="submit" 
          size="icon" 
          disabled={!input.trim() || disabled}
          className="h-[52px] w-[52px] shrink-0 rounded-full bg-primary hover:bg-primary/80 text-black transition-all duration-300 shadow-xl shadow-primary/10 mb-1"
        >
          <Send className="w-5 h-5 fill-current" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  );
}
