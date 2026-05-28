"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChatBubble } from '@/components/chat/chat-bubble';
import { ChatInput } from '@/components/chat/chat-input';
import { SudarshanChakra } from '@/components/chat/sudarshan-chakra';
import { ThinkingProcess } from '@/components/chat/thinking-process';
import { generateAIChatResponse, type AIChatResponseOutput } from '@/ai/flows/ai-chat-response';
import { Trash2, Github, LayoutDashboard, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export default function SudarshanChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLaunching, setIsLaunching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial splash screen duration
    const timer = setTimeout(() => setIsLaunching(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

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
      setError(err.message || 'The cosmic connection was severed.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLaunching) {
    return (
      <div className="h-screen w-full bg-[#030712] flex flex-col items-center justify-center space-y-8">
        <div className="relative">
          <SudarshanChakra className="w-32 h-32 md:w-48 md:h-48" />
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10 animate-pulse" />
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-[0.2em] uppercase">
            Sudarshan AI
          </h1>
          <p className="text-primary text-xs font-bold tracking-[0.4em] uppercase opacity-80">
            Manifesting Cosmic Intelligence
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#030712] text-slate-200 font-body transition-opacity duration-1000">
      {/* Header */}
      <header className="px-6 py-4 border-b border-white/5 bg-[#030712]/80 backdrop-blur-2xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <SudarshanChakra className="w-10 h-10" withFeather={false} />
            <div>
              <h1 className="text-xl font-black tracking-tight text-white leading-none">
                SUDARSHAN
              </h1>
              <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em] mt-1">
                Celestial Oracle
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white hover:bg-white/5 hidden sm:flex">
              <LayoutDashboard className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white hover:bg-white/5 hidden sm:flex">
              <Settings className="w-4 h-4" />
            </Button>
            <div className="h-6 w-[1px] bg-white/10 mx-2 hidden sm:block" />
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMessages([])}
              className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar">
        <div className="max-w-3xl mx-auto flex flex-col min-h-full">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-12 py-12">
              <div className="text-center space-y-6">
                <div className="inline-block p-1 rounded-full bg-primary/10 border border-primary/20 mb-4 px-3 py-1 text-[10px] font-bold text-primary tracking-widest uppercase">
                  Version 2.5 Eternal
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter">
                  Consult the Disc.
                </h2>
                <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed font-medium">
                  The Sudarshan Chakra cuts through ambiguity to reveal absolute truth. What do you seek?
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                {[
                  'What is the meaning of Dharma?',
                  'Analyze my strategic code structure',
                  'Explain quantum entanglement simply',
                  'Write a poem about the celestial chakra'
                ].map((hint) => (
                  <button
                    key={hint}
                    onClick={() => handleSend(hint)}
                    className="p-5 text-sm text-left bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-3xl transition-all duration-300 text-slate-300 hover:text-white hover:border-primary/40 group relative overflow-hidden"
                  >
                    <div className="flex justify-between items-center relative z-10">
                      {hint}
                      <SudarshanChakra className="w-4 h-4 opacity-0 group-hover:opacity-40 transition-opacity" withFeather={false} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8 pb-32">
              {messages.map((msg) => (
                <ChatBubble 
                  key={msg.id} 
                  message={msg.content} 
                  role={msg.role} 
                />
              ))}
              
              <ThinkingProcess isLoading={isLoading} />

              {error && (
                <div className="flex justify-center my-8">
                  <div className="bg-red-500/10 text-red-400 text-sm px-6 py-4 rounded-3xl border border-red-500/20 font-medium text-center shadow-2xl">
                    {error}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input Section */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#030712] via-[#030712] to-transparent pt-16 pb-6 px-4 z-20">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={handleSend} disabled={isLoading} />
          <div className="flex items-center justify-center gap-4 mt-4 text-[10px] font-bold text-slate-600 tracking-widest uppercase">
            <span>Celestial Protocol Active</span>
            <div className="w-1 h-1 rounded-full bg-slate-700" />
            <span>Encrypted via Cosmic Field</span>
          </div>
        </div>
      </div>
    </div>
  );
}
