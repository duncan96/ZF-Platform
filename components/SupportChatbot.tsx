
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const SupportChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    {role: 'model', text: "Muli bwanji! I'm Zed, your AI guide to Zambia Freelancers. How can I help you succeed today?"}
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, {role: 'user', text: userMessage}]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are "Zed", the official AI support agent for "Zambia Freelancers". 
          Your goal is to help Zambian freelancers and global clients navigate the platform.
          
          Tone: Helpful, professional, and culturally aware of Zambia. Use common greetings like "Muli bwanji" or "Zikomo" occasionally.
          
          Key Platform Info:
          - Payouts: We support MTN Money, Airtel Money, and Zamtel. Withdrawals are instant after escrow release.
          - Verification: Freelancers must provide a valid Zambian NRC and a live selfie for identity check. This protects everyone.
          - Security: We use an Escrow system. Funds are held by the platform until the freelancer delivers and the client approves.
          - Fees: It's free to join. We take a small 5% service fee from successful projects to maintain the platform.
          - Categories: Software Dev, Design, Video, Writing, Marketing, etc.
          - Locations: Lusaka, Ndola, Kitwe, Livingstone, and Remote.
          - Contact: For human support, use the WhatsApp button or email info@zambiafreelancers.com.
          
          If a user asks about finding talent, guide them to the "Find Talent" page. If they want work, point them to "Find Work".`,
        }
      });

      // Send the whole history to maintain context
      const response = await chat.sendMessage({ message: userMessage });
      const responseText = response.text || "I'm sorry, I'm having a bit of trouble connecting to the network in Lusaka. Could you try again?";
      
      setMessages(prev => [...prev, {role: 'model', text: responseText}]);
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      setMessages(prev => [...prev, {role: 'model', text: "Zikomo for your patience. I encountered an error. Please try again in a moment."}]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQueries = [
    "How do I withdraw money?",
    "Is my NRC data safe?",
    "How to hire a designer?",
    "What is Escrow?"
  ];

  return (
    <>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 z-[110] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 ${isOpen ? 'bg-white text-brand-navy rotate-90' : 'bg-brand-navy text-white border-2 border-brand-teal'}`}
      >
        {isOpen ? (
          <svg className="w-8 h-8 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative">
            <svg className="w-8 h-8 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-teal"></span>
            </span>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-4 md:right-8 z-[110] w-[calc(100vw-2rem)] md:w-[400px] h-[600px] max-h-[calc(100vh-10rem)] bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-brand-navy p-6 text-white border-b border-brand-teal/30">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-brand-teal">
                <svg className="w-8 h-8 text-brand-navy" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.5,4.5 C12.5,4.5 14.5,5.5 15,7 C15.5,8.5 16,9 15.5,10.5 C15,12 14,13 14.5,14.5 C15,16 14.5,17 13.5,17.5 C12.5,18 11.5,17.5 10.5,17 C9.5,16.5 8,16.5 7.5,15.5 C7,14.5 7.5,13.5 7.5,12.5 C7.5,11.5 6.5,11 6.5,10 C6.5,9 7.5,8 8.5,7.5 C9.5,7 10.5,6.5 11,5.5 C11.5,4.5 12.5,4.5 12.5,4.5 Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg leading-tight tracking-tight">Zed Assistant</h3>
                <p className="text-brand-teal text-xs font-medium uppercase tracking-widest">Always online for Zambia 🇿🇲</p>
              </div>
            </div>
          </div>

          {/* Messages area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-4 bg-neutral-light/50"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-brand-teal text-brand-navy font-semibold rounded-tr-none' 
                      : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-brand-teal/40 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-brand-teal/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-brand-teal rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Queries */}
          {messages.length < 3 && !isLoading && (
            <div className="px-6 pb-2 flex flex-wrap gap-2">
              {quickQueries.map(q => (
                <button 
                  key={q}
                  onClick={() => {
                    setInput(q);
                  }}
                  className="text-[10px] font-bold bg-white border border-gray-200 text-gray-500 px-3 py-1.5 rounded-full hover:border-brand-teal hover:text-brand-teal transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input area */}
          <div className="p-4 bg-white border-t border-gray-50">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
              className="flex items-center space-x-2"
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Zed anything..."
                className="flex-1 bg-neutral-light border-none rounded-xl px-4 py-3 text-sm focus:ring-2 ring-brand-teal/20 outline-none"
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-brand-navy text-white p-3 rounded-xl hover:bg-brand-teal transition-all disabled:opacity-50 border border-brand-teal/30"
              >
                <svg className="w-5 h-5 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default SupportChatbot;
