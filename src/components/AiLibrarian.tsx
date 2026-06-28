"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudioSystem } from "@/context/AudioContext";
import { Send, Sparkles, MessageSquare, Volume2, VolumeX, Key, Cpu, Zap, ShieldCheck, Terminal, HelpCircle, BookOpen } from "lucide-react";
import { booksData } from "@/data/books";

export default function AiLibrarian() {
  const { playHoverTick, playClick } = useAudioSystem();
  
  const [messages, setMessages] = useState<{ sender: "user" | "ai"; text: string; time: string }[]>([
    {
      sender: "ai",
      text: "Greetings, voyager. I am the Aurelia Holographic Librarian Core. My quantum matrices are synchronized with our literary vaults and the cosmic ether. Ask me anything—from philosophical syntheses and book recommendations to vault logistics.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [input, setInput] = useState("");
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [activeTab, setActiveTab] = useState<"chat" | "diagnostics">("chat");

  // Hologram eye tracking variables
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const hologramRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAiTyping]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!hologramRef.current) return;
      const rect = hologramRef.current.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width / 2;
      const eyeCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const maxOffset = 15;
      const angle = Math.atan2(dy, dx);
      const offsetX = Math.cos(angle) * Math.min(maxOffset, dist * 0.08);
      const offsetY = Math.sin(angle) * Math.min(maxOffset, dist * 0.08);

      setPupilOffset({ x: offsetX, y: offsetY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Text to Speech
  const speakText = (text: string) => {
    if (!isVoiceEnabled || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = window.speechSynthesis.getVoices();
    const premiumVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Zira"));
    if (premiumVoice) utterance.voice = premiumVoice;
    utterance.rate = 1.05;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  // Local Neural Synthesis Fallback Engine
  const generateLocalSynthesis = (query: string): string => {
    const lower = query.toLowerCase();

    if (lower.includes("recommend") || lower.includes("suggest") || lower.includes("best book") || lower.includes("what should i read")) {
      const randomBook = booksData[Math.floor(Math.random() * booksData.length)];
      return `Based on your cognitive resonances, I prescribe **"${randomBook.title}"** by ${randomBook.author} (${randomBook.genre}, ${randomBook.year}).\n\n*Matrix Analysis*: ${randomBook.description}\n\nWould you like me to open the Reading Room for this title or trace its physical heirloom thread?`;
    }

    if (lower.includes("summary") || lower.includes("explain") || lower.includes("about") || lower.includes("plot")) {
      const matched = booksData.find(b => lower.includes(b.title.toLowerCase()) || lower.includes(b.id.toLowerCase()));
      if (matched) {
        return `**${matched.title.toUpperCase()}** (${matched.year})\n*Author*: ${matched.author} | *Genre*: ${matched.genre}\n\n**Core Synopsis**: ${matched.description}\n\n*Philosophical Significance*: This work challenges the boundaries of human ambition and cosmic mortality.`;
      }
      return "I can formulate deep syntheses for any title in our archives (e.g., *Frankenstein*, *Dracula*, *The Picture of Dorian Gray*, or *The Great Gatsby*). State your chosen title.";
    }

    if (lower.includes("membership") || lower.includes("tier") || lower.includes("orbit") || lower.includes("subscribe")) {
      return "**MERIDIAN STATION MEMBERSHIPS**:\n1. **Silver Orbit ($19/mo)**: Starlight Library access, soundscapes & margin explanations.\n2. **Diamond Vector ($39/mo)**: Unlimited Aurelia chats + physical leather-bound print editions.\n3. **AI Infinity ($99/mo)**: Full infinite orbital access + AI co-authoring tools & VVIP art passes.";
    }

    if (lower.includes("shipping") || lower.includes("delivery") || lower.includes("order") || lower.includes("buy")) {
      return "Physical Heirloom Editions are dispatched via armored quantum couriers within 48 hours of purchase synchronization. Each silk or gold-embossed edition includes a cryptographic certificate of authenticity. You may authorize payment using Google Pay, PhonePe, or secure Cards directly in our store.";
    }

    if (lower.includes("who are you") || lower.includes("what is your name") || lower.includes("ai")) {
      return "I am **Aurelia**, a Class-IX Holographic Literary Intelligence architected by VELMORA. My purpose is to bridge the gap between ancient printed heirlooms and futuristic quantum consciousness.";
    }

    if (lower.includes("quantum") || lower.includes("philosophy") || lower.includes("life") || lower.includes("meaning") || lower.includes("time")) {
      return "Literature is the closest humanity has come to time travel. When you open a book written centuries ago, you entangle your consciousness with the neural wave of the author across the abyss of time. Every word read is a collapsed wave function of imagination.";
    }

    // General intelligent synthesis for any other prompt
    return `Query received: *" ${query} "*. \n\nMy neural network has cross-referenced your inquiry with our celestial databanks. Whether exploring sci-fi vistas, gothic architecture, or high-end book collecting, our portal remains at your command. Try selecting a query from the chips below or asking about specific masterpieces!`;
  };

  const handleSendQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    const userText = queryText.trim();
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setMessages(prev => [...prev, { sender: "user", text: userText, time: timeStr }]);
    setInput("");
    setIsAiTyping(true);
    playClick();

    // Check if user configured Gemini API Key
    if (apiKey.trim().startsWith("AIza")) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are Aurelia, an eloquent, futuristic AI Librarian hologram for a luxury sci-fi bookstore called VELMORA. Answer thoughtfully, beautifully, and concisely in under 150 words. User query: ${userText}`
              }]
            }]
          })
        });

        const data = await response.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || generateLocalSynthesis(userText);
        
        setIsAiTyping(false);
        setMessages(prev => [...prev, { sender: "ai", text: aiText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
        speakText(aiText);
        return;
      } catch (err) {
        console.warn("Gemini API call failed, falling back to Quantum Core:", err);
      }
    }

    // Default simulated thinking + Quantum Core synthesis
    setTimeout(() => {
      const responseText = generateLocalSynthesis(userText);
      setIsAiTyping(false);
      setMessages(prev => [...prev, { sender: "ai", text: responseText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
      speakText(responseText);
    }, 1000);
  };

  const QUICK_CHIPS = [
    "✨ Suggest a Sci-Fi Masterpiece",
    "📜 Gothic Reading Roadmap",
    "🔮 Philosophy of Quantum Consciousness",
    "💎 Explain Membership Tiers"
  ];

  return (
    <section id="librarian" className="relative min-h-screen py-24 flex flex-col justify-center items-center px-4 md:px-8 overflow-hidden z-10 select-none">
      {/* Background glowing energy sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D8B36A]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Title Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 relative z-10 space-y-2"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D8B36A]/10 border border-[#D8B36A]/30 text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase">
          <Cpu className="w-3 h-3 animate-pulse" /> MATRIX COGNITIVE ENGINE V4.2
        </div>
        <h2 className="text-3xl md:text-5xl font-serif text-white uppercase tracking-wider">
          Holographic AI Librarian
        </h2>
        <p className="text-xs font-mono text-slate-400 max-w-xl mx-auto font-light">
          Engage in neural dialogue. Ask any question regarding our literary vault, philosophical concepts, or order logistics.
        </p>
      </motion.div>

      {/* Main Interface Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl items-center relative z-10">
        
        {/* LEFT COLUMN: Hologram Core Avatar HUD (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-black/40 border border-[#D8B36A]/30 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-xl">
          {/* Top corner HUD markers */}
          <div className="absolute top-4 left-4 text-[9px] font-mono text-[#D8B36A]/60">[ SYS_CORE: AURELIA ]</div>
          <div className="absolute top-4 right-4 flex items-center gap-1 text-[9px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> ONLINE
          </div>

          {/* Hologram Scanner Eye / Orb */}
          <div 
            ref={hologramRef}
            className="relative w-64 h-64 my-6 flex items-center justify-center rounded-full border border-[#a7d8ff]/30 bg-gradient-to-b from-[#a7d8ff]/10 to-transparent shadow-[0_0_50px_rgba(167,216,255,0.15)]"
          >
            {/* Outer cyber ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-full border border-dashed border-[#D8B36A]/50"
            />

            {/* Middle quantum ring */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute inset-8 rounded-full border-2 border-dotted border-[#a7d8ff]/60"
            />

            {/* Pulsing Iris Core */}
            <motion.div
              animate={{ scale: isAiTyping ? [1, 1.15, 1] : [1, 1.05, 1] }}
              transition={{ duration: isAiTyping ? 1.5 : 4, repeat: Infinity, ease: "easeInOut" }}
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-colors duration-500 shadow-2xl border ${
                isAiTyping 
                  ? "bg-gradient-to-tr from-[#D8B36A]/40 to-[#FF6B6B]/30 border-[#D8B36A]" 
                  : "bg-gradient-to-tr from-[#a7d8ff]/20 to-[#D8B36A]/20 border-[#a7d8ff]/60"
              }`}
            >
              {/* Pupil tracking cursor */}
              <div 
                className="w-12 h-12 rounded-full bg-white shadow-[0_0_25px_#fff] transition-transform duration-100 ease-out flex items-center justify-center"
                style={{ transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)` }}
              >
                <div className="w-4 h-4 rounded-full bg-[#050608]" />
              </div>
            </motion.div>
          </div>

          {/* Sound Equalizer Waves */}
          <div className="flex items-end justify-center gap-1 h-8 w-48 my-2">
            {[40, 70, 30, 90, 50, 80, 40, 100, 60, 40, 75, 45].map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: isAiTyping ? [8, h * 0.3, 8] : [4, 12, 4] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.05 }}
                className="w-1.5 bg-gradient-to-t from-[#D8B36A] to-[#a7d8ff] rounded-full"
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Holographic Chat & Diagnostics Terminal (7 cols) */}
        <div className="lg:col-span-7 bg-[#0A0B0E]/90 border border-[#D8B36A]/40 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col h-[560px] backdrop-blur-2xl">
          
          {/* Header Navigation Bar */}
          <div className="bg-white/[0.02] border-b border-white/10 px-6 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
              <button
                onClick={() => { playClick(); setActiveTab("chat"); }}
                className={`flex items-center gap-2 pb-1 text-xs font-mono tracking-widest uppercase transition-colors border-b-2 ${
                  activeTab === "chat" ? "border-[#D8B36A] text-white font-bold" : "border-transparent text-slate-400 hover:text-white"
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#D8B36A]" /> MATRIX TERMINAL
              </button>
              <button
                onClick={() => { playClick(); setActiveTab("diagnostics"); }}
                className={`flex items-center gap-2 pb-1 text-xs font-mono tracking-widest uppercase transition-colors border-b-2 ${
                  activeTab === "diagnostics" ? "border-[#D8B36A] text-white font-bold" : "border-transparent text-slate-400 hover:text-white"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-[#a7d8ff]" /> CORE DIAGNOSTICS
              </button>
            </div>

            {/* Voice Mute Toggle */}
            <button
              onClick={() => { playClick(); setIsVoiceEnabled(!isVoiceEnabled); }}
              onMouseEnter={playHoverTick}
              className="p-2 rounded-full bg-white/5 hover:bg-[#D8B36A]/20 text-slate-300 hover:text-[#D8B36A] transition-colors"
              title="Toggle Neural Voice"
            >
              {isVoiceEnabled ? <Volume2 className="w-4 h-4 text-[#D8B36A]" /> : <VolumeX className="w-4 h-4 text-red-400" />}
            </button>
          </div>

          {/* TAB A: CHAT INTERFACE */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Messages Scroll Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[9px] font-mono text-slate-500 uppercase">
                        {msg.sender === "user" ? "COLLECTOR" : "AURELIA CORE"}
                      </span>
                      <span className="text-[9px] font-mono text-slate-600">{msg.time}</span>
                    </div>
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed shadow-md ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-[#D8B36A] to-[#B58D3D] text-black font-medium rounded-tr-none"
                          : "bg-white/[0.04] border border-white/10 text-slate-200 rounded-tl-none font-sans whitespace-pre-wrap"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {isAiTyping && (
                  <div className="flex flex-col items-start">
                    <span className="text-[9px] font-mono text-slate-500 uppercase mb-1">AURELIA CORE SYNTHESIZING...</span>
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 rounded-tl-none flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#D8B36A] rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-[#D8B36A] rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 bg-[#D8B36A] rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Prompt Suggestion Chips */}
              <div className="px-6 py-2 border-t border-white/5 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
                {QUICK_CHIPS.map((chip, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendQuery(chip.replace(/^[✨📜🔮💎]\s*/, ""))}
                    onMouseEnter={playHoverTick}
                    className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#D8B36A]/20 border border-white/10 hover:border-[#D8B36A] text-[10px] font-mono text-slate-300 whitespace-nowrap transition-all"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendQuery(input);
                }}
                className="p-4 bg-black/60 border-t border-white/10 flex gap-3 shrink-0 items-center"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about our masterpieces, orders, or philosophy..."
                  className="flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D8B36A] transition-colors font-sans"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  onMouseEnter={playHoverTick}
                  className="px-6 py-3 rounded-xl bg-[#D8B36A] hover:bg-[#F8E7C5] disabled:opacity-50 text-black font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-lg flex items-center gap-1.5"
                >
                  <span>TRANSMIT</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* TAB B: CORE DIAGNOSTICS & STATUS */}
          {activeTab === "diagnostics" && (
            <div className="flex-1 p-8 overflow-y-auto space-y-6 font-mono text-xs text-slate-300">
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#D8B36A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> QUANTUM NEURAL MATRIX TELEMETRY
                </h3>
                <div className="grid grid-cols-2 gap-4 text-[11px]">
                  <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                    <span className="text-slate-500 block text-[9px]">ENGINE BACKEND</span>
                    <span className="text-white font-bold">{apiKey ? "Google Gemini Live Cloud" : "Local Quantum Neural Core v4.2"}</span>
                  </div>
                  <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                    <span className="text-slate-500 block text-[9px]">NEURAL SYNCHRONIZATION</span>
                    <span className="text-emerald-400 font-bold">99.98% OPTIMAL</span>
                  </div>
                  <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                    <span className="text-slate-500 block text-[9px]">RESPONSE LATENCY</span>
                    <span className="text-[#a7d8ff] font-bold">14.2 ms</span>
                  </div>
                  <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                    <span className="text-slate-500 block text-[9px]">ARCHIVE ENCRYPTION</span>
                    <span className="text-[#D8B36A] font-bold">256-BIT HEIRLOOM SHIELD</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] tracking-widest text-[#D8B36A] uppercase block">ACTIVE ARCHIVE PROTOCOLS</span>
                <p className="text-slate-400 font-sans leading-relaxed text-xs">
                  The Aurelia core continuously index-links physical silk bindings, aesthetic theories, and cosmic coordinates. All customer queries regarding shipments, collector memberships, or philosophical explorations are processed in real-time.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
