"use client";

import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, User, Send, Sparkles } from "lucide-react";
import { useMigrationStore } from "@/store/useMigrationStore";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
}

export function AIChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "ai",
      content: "Hello! I am Kripyaa AI. I can help explain migration rules, schema differences, or help fix validation errors. How can I assist you today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const addLog = useMigrationStore((state) => state.addLog);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    addLog(`User asked AI: ${input}`, 'info');

    try {
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });
      if (!res.ok) throw new Error("Chat failed");
      const data = await res.json();
      
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: data.response
      };
      setMessages((prev) => [...prev, aiResponse]);
      addLog('AI resolved query and responded.', 'success');
    } catch (e) {
      setMessages((prev) => [...prev, { id: Date.now().toString(), role: "ai", content: "Sorry, I am having trouble connecting to my AI service. Ensure the backend is active." }]);
      addLog('AI connection failed to reach backend router.', 'error');
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="w-80 border-l border-border/40 glass-panel hidden lg:flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-border/30 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
        <h2 className="font-semibold text-sm tracking-tight">AI Assistant</h2>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto overflow-x-hidden">
        <div className="space-y-4 min-h-full">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 text-sm ${msg.role === 'ai' ? '' : 'flex-row-reverse'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-primary/20 text-primary' : 'bg-secondary text-foreground'}`}>
                {msg.role === 'ai' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>
              <div className={`p-3 rounded-xl max-w-[85%] whitespace-pre-wrap ${msg.role === 'ai' ? 'bg-secondary/40 text-foreground border border-border/30' : 'bg-primary text-primary-foreground'} leading-relaxed`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3 text-sm">
              <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-primary/20 text-primary">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="p-4 rounded-xl max-w-[85%] bg-secondary/40 text-foreground border border-border/30 flex items-center gap-1.5 h-10">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={scrollRef} className="h-1" />
        </div>
      </div>

      <div className="p-4 border-t border-border/30 bg-background/50 backdrop-blur">
        <form onSubmit={handleSend} className="relative flex items-center">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
            placeholder={isTyping ? "AI is typing..." : "Ask AI anything..."} 
            className="pr-10 bg-secondary/30 border-border/50 focus-visible:ring-primary/50 text-sm h-10 shadow-inner"
          />
          <Button type="submit" disabled={isTyping} size="icon" variant="ghost" className="absolute right-1 w-8 h-8 text-muted-foreground hover:text-primary transition-colors">
            <Send className="w-3.5 h-3.5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
