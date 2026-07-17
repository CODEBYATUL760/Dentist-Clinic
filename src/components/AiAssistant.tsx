import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, X, HeartPulse, User, Bot, AlertCircle, Calendar } from "lucide-react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export default function AiAssistant({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hello! I am **SmileBot**, your AI Dental Health Guide at SmileCare Clinic Indore. 🦷✨\n\nHow can I help you today? You can ask me about:\n• Dental implants & procedures\n• Toothaches or gum sensitivity\n• Custom aligners & pricing guides\n• Scheduling your clinical visit!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    if (!textToSend) setInput(""); // Clear typing bar

    // Append user message
    const updatedMessages = [...messages, { role: "user" as const, text }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      // Proxy to Express server which safely uses Gemini API key
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: updatedMessages.slice(-6) // Send last few messages as conversational context
        })
      });

      const data = await response.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
      } else {
        throw new Error("Missing reply");
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        { 
          role: "model", 
          text: "I'm sorry, I'm having trouble communicating with my dental database right now. If you have an active dental emergency, please call Dr. Aryan Mehta directly at **+91 9876543210**." 
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Pre-configured suggestive questions
  const suggestions = [
    "Tell me about dental implants",
    "I have sharp tooth pain, what should I do?",
    "How much do invisible aligners cost?",
    "What are Dr. Aryan Mehta's working hours?"
  ];

  return (
    <div className="fixed bottom-6 left-6 md:left-auto md:right-24 z-50">
      
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white flex items-center justify-center shadow-lg shadow-blue-200 dark:shadow-none hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
          title="SmileCare AI Health Assistant"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 transition-transform group-hover:scale-105" />
            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full animate-bounce"></span>
          </div>
        </button>
      )}

      {/* Main Chat Box Container */}
      {isOpen && (
        <div className="w-[320px] sm:w-[360px] h-[480px] bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl shadow-xl flex flex-col overflow-hidden transition-all duration-300">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-lg bg-white/20 flex items-center justify-center font-bold">
                <Bot className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold tracking-tight flex items-center gap-1">
                  SmileBot
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-current" />
                </h4>
                <p className="text-[10px] text-blue-100 font-medium">Secured Clinical AI Companion</p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/15 rounded-lg text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Warning Banner */}
          <div className="bg-amber-500/5 border-b border-amber-500/10 px-3 py-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5 shrink-0">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>AI guidance. No physical diagnostic authority.</span>
          </div>

          {/* Scrollable Message Box */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20 scroll-smooth"
          >
            {messages.map((m, index) => {
              const isModel = m.role === "model";
              return (
                <div 
                  key={index}
                  className={`flex gap-2 max-w-[85%] ${isModel ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Bubble Profile Avatar */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-[10px] ${
                    isModel ? "bg-blue-600" : "bg-slate-700"
                  }`}>
                    {isModel ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Bubble text */}
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed space-y-1.5 ${
                    isModel 
                      ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-tl-none" 
                      : "bg-blue-600 text-white rounded-tr-none"
                  }`}>
                    {/* Markdown Renderer simulation for lists and bold styling */}
                    {m.text.split("\n").map((line, lineIdx) => {
                      // Check for bold matches e.g. **Title**
                      let content = line;
                      let formattedParts: React.ReactNode[] = [];
                      const boldRegex = /\*\*(.*?)\*\*/g;
                      let lastIndex = 0;
                      let match;

                      while ((match = boldRegex.exec(line)) !== null) {
                        if (match.index > lastIndex) {
                          formattedParts.push(line.substring(lastIndex, match.index));
                        }
                        formattedParts.push(<strong key={match.index} className="font-extrabold">{match[1]}</strong>);
                        lastIndex = boldRegex.lastIndex;
                      }
                      if (lastIndex < line.length) {
                        formattedParts.push(line.substring(lastIndex));
                      }

                      return (
                        <p key={lineIdx} className={line.startsWith("•") ? "pl-2 -indent-2" : ""}>
                          {formattedParts.length > 0 ? formattedParts : content}
                        </p>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Loading / Typing bubble */}
            {loading && (
              <div className="flex gap-2 max-w-[85%] mr-auto">
                <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-white dark:bg-slate-800 text-slate-400 p-3.5 rounded-2xl rounded-tl-none text-xs border border-slate-100 dark:border-slate-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          {/* Suggested Queries row */}
          {messages.length === 1 && (
            <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0 space-y-1.5">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Suggested Queries:</p>
              <div className="flex flex-col gap-1">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(suggestion)}
                    className="w-full text-left px-2.5 py-1.5 bg-white dark:bg-slate-850 hover:bg-blue-50 dark:hover:bg-slate-800 rounded border border-slate-200/60 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 font-medium truncate"
                  >
                    ➔ {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Book Appointment CTA trigger */}
          <div className="px-4 py-2 bg-slate-100 dark:bg-slate-950/80 border-t border-slate-100 dark:border-slate-900 shrink-0 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-semibold">Want a physical consult?</span>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="text-blue-600 dark:text-blue-400 font-extrabold hover:underline flex items-center gap-0.5"
            >
              <Calendar className="w-3.5 h-3.5" /> Book with Dr. Aryan
            </button>
          </div>

          {/* Footer Input Form */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 shrink-0 flex gap-2"
          >
            <input
              type="text"
              placeholder="Type dental question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-300 flex items-center justify-center text-white transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
