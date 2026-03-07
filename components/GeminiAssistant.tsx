
import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, X, Sparkles } from 'lucide-react';
import { getMarketAssistantResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'Assistant',
      content: 'Welcome to Nexus. How can I assist your secure browsing today?',
      timestamp: new Date().toLocaleTimeString(),
      isAi: true
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You',
      content: input,
      timestamp: new Date().toLocaleTimeString(),
      isAi: false
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getMarketAssistantResponse(input);
    
    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'Assistant',
      content: responseText || 'System error. Tunnel lost.',
      timestamp: new Date().toLocaleTimeString(),
      isAi: true
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 md:w-96 h-[500px] bg-[#0a0a0a] border border-gray-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 bg-purple-600/10 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="text-purple-500" size={20} />
              <span className="font-bold text-sm tracking-wide">NEXUS AI ASSISTANT</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isAi ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.isAi 
                    ? 'bg-gray-800 text-gray-200 rounded-tl-none' 
                    : 'bg-purple-600 text-white rounded-tr-none'
                }`}>
                  <p>{msg.content}</p>
                  <span className="text-[10px] opacity-50 block mt-1">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-800 bg-[#0a0a0a]">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about security or products..."
                className="w-full bg-gray-900 border border-gray-800 rounded-xl py-2 pl-4 pr-12 text-sm focus:outline-none focus:border-purple-600"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-purple-500 hover:text-purple-400 disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg hover:bg-purple-500 transition-all hover:scale-105 group relative"
        >
          <Bot size={28} />
          <div className="absolute -top-1 -right-1">
            <Sparkles size={16} className="text-yellow-400 animate-pulse" />
          </div>
        </button>
      )}
    </div>
  );
};

export default GeminiAssistant;
