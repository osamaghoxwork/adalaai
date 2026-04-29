import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GoogleGenAI } from '@google/genai';

const getAiClient = () => {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === '') {
        console.warn("GEMINI_API_KEY is missing. AI features will not work.");
        throw new Error("MISSING_API_KEY");
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export const AIAssistant = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: 'مرحباً، أنا المساعد الذكي لبرنامج عدالة. كيف يمكنني مساعدتك؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      // Very basic system context for the AI
      const systemInstruction = `You are the AI assistant for 'Adala' (عدالة), a platform for unbiased CV evaluation and AI fairness auditing. 
      The app has features: 1. Unbiased CV Evaluation (removes demographic data), 2. AI Fairness Audit (audits AI models for bias against age/gender/etc), 3. Smart Anonymization. 
      Answer questions concisely in the user's language (default Arabic). Be helpful and professional.`;
      
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            ...messages.map(m => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }]
            })),
            { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
            systemInstruction: systemInstruction,
        }
      });

      if (response.text) {
        setMessages(prev => [...prev, { role: 'assistant', content: response.text }]);
      }
    } catch (error: any) {
      console.error("AI Error:", error);
      if (error.message === "MISSING_API_KEY") {
          setMessages(prev => [...prev, { role: 'assistant', content: 'عذراً، مفتاح API الخاص بـ Gemini مفقود. إذا قمت بنشر التطبيق على متصفح أو استضافة مثل Netlify، يرجى إضافة GEMINI_API_KEY في إعدادات البيئة (Environment Variables) ثم إعادة البناء.' }]);
      } else {
          setMessages(prev => [...prev, { role: 'assistant', content: 'عذراً، حدث خطأ أثناء الاتصال بالخادم.' }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 rtl:left-6 ltr:right-6 bg-secondary text-white p-4 rounded-full shadow-ambient hover:bg-opacity-90 transition-all z-50 transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 rtl:left-6 ltr:right-6 w-80 sm:w-96 bg-white rounded-xl shadow-ambient border border-slate-200 flex flex-col overflow-hidden z-50 h-[500px] max-h-[80vh]">
          {/* Header */}
          <div className="bg-primary text-white p-4 flex justify-between items-center rtl:flex-row-reverse ltr:flex-row">
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors rtl:mr-auto ltr:ml-auto">
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-heading font-medium">المساعد الذكي - عدالة</h3>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === 'user' 
                    ? 'bg-secondary text-white rounded-br-none rtl:rounded-bl-none rtl:rounded-br-lg' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none rtl:rounded-br-none rtl:rounded-bl-lg'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 text-slate-500 p-3 rounded-lg rounded-bl-none text-xs flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-slate-200 flex gap-2 rtl:flex-row-reverse ltr:flex-row">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب سؤالك هنا..."
              className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-secondary rtl:text-right"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-secondary text-white p-2 rounded-lg hover:bg-opacity-90 disabled:opacity-50 transition-colors"
            >
              <Send className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
