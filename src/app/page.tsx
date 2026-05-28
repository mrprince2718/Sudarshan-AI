"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChatBubble } from '@/components/chat/chat-bubble';
import { ChatInput } from '@/components/chat/chat-input';
import { generateAIChatResponse, type AIChatResponseOutput } from '@/ai/flows/ai-chat-response';
import { Bot, Sparkles, Terminal, Trash2, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Keep last 10 messages for context
      const history = messages.slice(-10).map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      }));

      const response: AIChatResponseOutput = await generateAIChatResponse({
        message: text,
        history: history,
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setError(err.message || 'Something went wrong. Please check your API key.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0A] text-slate-200 font-body">
      {/* Header */}
      <header className="px-6 py-4 border-b border-white/5 bg-[#0A0A0A]/90 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-xl border border-primary/30">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                Akasha AI
              </h1>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                Gemini 2.5 Flash
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={clearChat}
              className="text-slate-400 hover:text-white hover:bg-white/5"
              title="Clear Conversation"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-slate-500 ml-4">
              <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5" /> Production Ready</span>
              <a href="https://github.com" target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Github className="w-3.5 h-3.5" /> Source
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth"
      >
        <div className="max-w-3xl mx-auto flex flex-col min-h-full">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-8 text-center py-12 animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <div className="relative w-24 h-24 rounded-3xl bg-[#1A1A1A] flex items-center justify-center shadow-2xl border border-white/10 rotate-3 transition-transform hover:rotate-0 duration-500">
                  <Sparkles className="w-12 h-12 text-primary" />
                </div>
              </div>
              <div className="space-y-3">
                <h2 className="text-4xl font-black text-white tracking-tighter">
                  Welcome to Akasha AI
                </h2>
                <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
                  Your cosmic intelligence partner. Ready to assist with coding, writing, and logical strategy.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mt-8">
                {[
                  'What is the origin of the word Akasha?', 
                  'Write a high-performance Rust function', 
                  'Explain the concept of Dharma in life', 
                  'Help me optimize my React application'
                ].map((hint) => (
                  <button
                    key={hint}
                    onClick={() => handleSend(hint)}
                    className="p-4 text-sm text-left bg-[#1A1A1A] hover:bg-[#252525] border border-white/5 rounded-2xl transition-all duration-200 text-slate-300 hover:text-white hover:border-primary/20 group"
                  >
                    <span className="flex justify-between items-center">
                      {hint}
                      <Sparkles className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6 pb-24">
              {messages.map((msg) => (
                <ChatBubble 
                  key={msg.id} 
                  message={msg.content} 
                  role={msg.role} 
                />
              ))}
              {isLoading && (
                <ChatBubble 
                  message="" 
                  role="model" 
                  isThinking={true} 
                />
              )}
              {error && (
                <div className="flex justify-center my-6 animate-fade-in">
                  <div className="bg-destructive/10 text-destructive text-sm px-6 py-4 rounded-2xl border border-destructive/20 font-medium shadow-2xl max-w-md text-center">
                    <p className="font-bold mb-1">System Interrupt</p>
                    <p className="opacity-80">{error}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input Section */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent pt-12 pb-4 px-4 z-20">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={handleSend} disabled={isLoading} />
          <p className="text-[10px] text-center text-slate-600 mt-2">
            Akasha AI provides information for guidance. Always verify critical facts.
          </p>
        </div>
      </div>

      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}
