"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChatBubble } from '@/components/chat/chat-bubble';
import { ChatInput } from '@/components/chat/chat-input';
import { generateAIChatResponse, type AIChatResponseOutput } from '@/ai/flows/ai-chat-response';
import { Bot, Sparkles, Terminal } from 'lucide-react';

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
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const history = messages.slice(-6).map((msg) => ({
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
    } catch (err) {
      console.error('Chat error:', err);
      setError('Connection lost. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0A] text-slate-200 font-body">
      {/* Header */}
      <header className="px-6 py-4 border-b border-white/5 bg-[#0A0A0A]/90 backdrop-blur-xl sticky top-0 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-xl border border-primary/30">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                AI Assistant
              </h1>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                Gemini 2.5 Flash
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5" /> Deploy Ready</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Pro Mode</span>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth custom-scrollbar"
      >
        <div className="max-w-3xl mx-auto flex flex-col min-h-full">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center py-12 animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <div className="relative w-24 h-24 rounded-3xl bg-[#1A1A1A] flex items-center justify-center shadow-2xl border border-white/10 rotate-3">
                  <Bot className="w-12 h-12 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-white tracking-tighter">
                  How can I help you?
                </h2>
                <p className="text-slate-400 text-lg max-w-md mx-auto">
                  Your instant AI companion. Ask me anything from code to creative writing.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mt-8">
                {['Write a short story', 'Debug some React code', 'Explain quantum physics', 'Plan a travel itinerary'].map((hint) => (
                  <button
                    key={hint}
                    onClick={() => handleSend(hint)}
                    className="p-4 text-sm text-left bg-[#1A1A1A] hover:bg-[#252525] border border-white/5 rounded-2xl transition-all duration-200 text-slate-300 hover:text-white"
                  >
                    {hint}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6 pb-4">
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
                  <p className="bg-destructive/10 text-destructive text-sm px-6 py-3 rounded-2xl border border-destructive/20 font-semibold shadow-2xl">
                    {error}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent pt-10 pb-4">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.15);
        }
      `}</style>
    </div>
  );
}
