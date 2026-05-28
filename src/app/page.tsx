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
    const timer = setTimeout(() => setIsLaunching(false), 3500);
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
      <div className="h-screen w-full bg-[#010206] flex flex-col items-center justify-center space-y-12">
        <div className="relative group">
          <SudarshanChakra className="w-40 h-40 md:w-56 md:h-56" />
          <div className="absolute inset-0 bg-primary/30 blur-[100px] rounded-full -z-10 animate-pulse" />
          <div className="absolute inset-0 bg-primary/10 blur-[40px] rounded-full -z-10 animate-spin-slow" />
        </div>
        <div className="text-center space-y-4 animate-fade-in-scale">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-[0.25em] uppercase bg-clip-text text-transparent bg-gradient-to-b from-white to-primary">
            Sudarshan AI
          </h1>
          <p className="text-primary text-xs md:text-sm font-bold tracking-[0.5em] uppercase opacity-90">
            Manifesting Cosmic Intelligence
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#02040a] text-slate-200 font-body transition-opacity duration-1000">
      {/* Header */}
      <header className="px-6 py-4 border-b border-primary/10 bg-[#02040a]/80 backdrop-blur-3xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 group">
            <SudarshanChakra className="w-10 h-10" withFeather={false} />
            <div>
              <h1 className="text-xl font-black tracking-tight text-white leading-none bg-clip-text text-transparent bg-gradient-to-r from-white to-primary">
                SUDARSHAN
              </h1>
              <p className="text-[9px] text-primary font-bold uppercase tracking-[0.3em] mt-1 opacity-80">
                Celestial Oracle
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-primary hover:bg-primary/5 hidden sm:flex">
              <LayoutDashboard className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-primary hover:bg-primary/5 hidden sm:flex">
              <Settings className="w-4 h-4" />
            </Button>
            <div className="h-6 w-[1px] bg-primary/10 mx-2 hidden sm:block" />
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
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar relative">
        <div className="max-w-3xl mx-auto flex flex-col min-h-full">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-16 py-12">
              <div className="text-center space-y-8 animate-fade-in-scale">
                <div className="inline-block p-1 rounded-full bg-primary/10 border border-primary/20 mb-4 px-4 py-1.5 text-[10px] font-bold text-primary tracking-[0.3em] uppercase">
                  Version 2.5 Eternal
                </div>
                <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
                  Consult <span className="text-primary">the Disc.</span>
                </h2>
                <p className="text-slate-400 text-lg md:text-xl max-w-lg mx-auto leading-relaxed font-medium">
                  The Sudarshan Chakra cuts through ambiguity to reveal absolute truth. What do you seek in the cosmic field?
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl animate-fade-in-scale delay-200">
                {[
                  'What is the meaning of Dharma?',
                  'Analyze my strategy with precision',
                  'Explain quantum entanglement simply',
                  'Write a poem about the celestial chakra'
                ].map((hint) => (
                  <button
                    key={hint}
                    onClick={() => handleSend(hint)}
                    className="p-6 text-sm md:text-base text-left bg-white/[0.01] hover:bg-primary/5 border border-white/5 rounded-3xl transition-all duration-500 text-slate-300 hover:text-white hover:border-primary/50 group relative overflow-hidden backdrop-blur-sm"
                  >
                    <div className="flex justify-between items-center relative z-10">
                      {hint}
                      <SudarshanChakra className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0" withFeather={false} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-10 pb-36">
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
                  <div className="bg-red-500/10 text-red-400 text-sm px-8 py-5 rounded-3xl border border-red-500/20 font-medium text-center shadow-2xl backdrop-blur-xl">
                    {error}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input Section */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#02040a] via-[#02040a] to-transparent pt-20 pb-8 px-4 z-20">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={handleSend} disabled={isLoading} />
          <div className="flex items-center justify-center gap-6 mt-6 text-[10px] font-bold text-slate-600 tracking-[0.4em] uppercase">
            <span>Celestial Protocol Active</span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" />
            <span>Encrypted via Cosmic Field</span>
          </div>
        </div>
      </div>
    </div>
  );
}
