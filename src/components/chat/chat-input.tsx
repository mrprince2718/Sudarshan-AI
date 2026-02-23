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
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  return (
    <div className="border-t border-white/5 bg-[#121212] p-4 sticky bottom-0">
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex gap-2 items-end">
        <div className="relative flex-1">
          <Textarea
            ref={textareaRef}
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="min-h-[48px] max-h-[120px] resize-none bg-[#212121] border-none text-white focus-visible:ring-1 focus-visible:ring-primary/50 pr-4 py-3 rounded-xl placeholder:text-muted-foreground/60"
          />
        </div>
        <Button 
          type="submit" 
          size="icon" 
          disabled={!input.trim() || disabled}
          className="h-[48px] w-[48px] shrink-0 rounded-xl bg-primary hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/20"
        >
          <Send className="w-5 h-5" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  );
}