"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChatBubble } from '@/components/chat/chat-bubble';
import { ChatInput } from '@/components/chat/chat-input';
import { generateAIChatResponse, type AIChatResponseOutput } from '@/ai/flows/ai-chat-response';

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
      // Map history to the format required by the flow (last 10 messages for context)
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
    } catch (err) {
      console.error('Chat error:', err);
      setError('Something went wrong. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#121212] text-white">
      {/* Header */}
      <header className="px-6 py-4 border-b border-white/5 bg-[#121212]/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-headline font-bold tracking-tight text-white/90">
            Sarvam AI
          </h1>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Online</span>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar"
      >
        <div className="max-w-3xl mx-auto flex flex-col min-h-full">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4 text-center p-8 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-[#212121] flex items-center justify-center mb-4 shadow-xl border border-white/5">
                <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                </svg>
              </div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-white tracking-tight">
                Hello Prince!
              </h2>
              <p className="text-muted-foreground max-w-sm mx-auto text-lg">
                I'm your professional assistant. How can I help you today?
              </p>
            </div>
          ) : (
            <div className="space-y-2">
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
                <div className="flex justify-center my-4 animate-fade-in">
                  <p className="bg-destructive/10 text-destructive text-sm px-4 py-2 rounded-full border border-destructive/20 font-medium">
                    {error}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input Section */}
      <ChatInput onSend={handleSend} disabled={isLoading} />

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}