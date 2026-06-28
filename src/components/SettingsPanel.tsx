"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Bell, CreditCard, LogOut, Upload, ShieldCheck, Sparkles, Paintbrush, RefreshCw, PlusCircle } from "lucide-react";
import { useAudioSystem } from "@/context/AudioContext";

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  subscription: string;
  notifications: {
    general: boolean;
    newBook: boolean;
  };
  paymentMethods: Array<{
    id: string;
    type: string;
    last4: string;
    expiry: string;
  }>;
}

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

export default function SettingsPanel({ isOpen, onClose, onSignOut }: SettingsPanelProps) {
  const { playHoverTick, playClick } = useAudioSystem();
  
  // Load initial settings from localStorage if available
  const [profile, setProfile] = useState<UserProfile>({
    name: "Alex Mercer",
    email: "alex.mercer@velmora.com",
    avatar: "",
    subscription: "AI Premium Voyager",
    notifications: {
      general: true,
      newBook: true,
    },
    paymentMethods: [
      { id: "1", type: "visa", last4: "4242", expiry: "12/28" },
      { id: "2", type: "mastercard", last4: "8899", expiry: "09/27" }
    ]
  });

  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "billing" | "theme">("profile");
  const [themeAccent, setThemeAccent] = useState<"gold" | "emerald" | "ruby">("gold");
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState("");
  const [newCardExpiry, setNewCardExpiry] = useState("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync profile state with localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("velmora_user_profile");
      if (saved) {
        try {
          setProfile(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse saved profile", e);
        }
      }
      const savedAccent = localStorage.getItem("velmora_theme_accent");
      if (savedAccent) {
        setThemeAccent(savedAccent as any);
      }
    }
  }, []);

  const saveProfile = (updated: UserProfile) => {
    setProfile(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("velmora_user_profile", JSON.stringify(updated));
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const updated = { ...profile, avatar: base64String };
        saveProfile(updated);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCardNumber.length < 4) return;
    
    const last4 = newCardNumber.slice(-4);
    const updated = {
      ...profile,
      paymentMethods: [
        ...profile.paymentMethods,
        {
          id: Date.now().toString(),
          type: newCardNumber.startsWith("4") ? "visa" : "mastercard",
          last4,
          expiry: newCardExpiry || "12/29",
        }
      ]
    };
    saveProfile(updated);
    setIsAddingCard(false);
    setNewCardNumber("");
    setNewCardExpiry("");
  };

  const handleRemoveCard = (cardId: string) => {
    const updated = {
      ...profile,
      paymentMethods: profile.paymentMethods.filter(c => c.id !== cardId)
    };
    saveProfile(updated);
  };

  const handleThemeChange = (accent: "gold" | "emerald" | "ruby") => {
    setThemeAccent(accent);
    if (typeof window !== "undefined") {
      localStorage.setItem("velmora_theme_accent", accent);
    }
  };

  const handleScrollToMemberships = () => {
    onClose();
    const el = document.getElementById("membership");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleResetApp = () => {
    if (confirm("Are you sure you want to reset all simulated database configurations? This will clear settings and cache.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden bg-black/60 backdrop-blur-sm">
        {/* Backdrop close */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 cursor-pointer"
          onClick={onClose}
        />

        {/* Sliding Panel */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full max-w-lg h-full bg-[#08090C] border-l border-white/5 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#0C0D12]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#D8B36A]" />
              <span className="font-serif text-lg tracking-wider text-white uppercase">Control Sanctuary</span>
            </div>
            <button
              onClick={onClose}
              onMouseEnter={playHoverTick}
              className="p-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Container */}
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-1/4 border-r border-white/5 bg-[#0A0B0E] p-3 flex flex-col gap-2">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "notifications", label: "Alerts", icon: Bell },
                { id: "billing", label: "Billing", icon: CreditCard },
                { id: "theme", label: "Styling", icon: Paintbrush }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      playClick();
                      setActiveTab(tab.id as any);
                    }}
                    onMouseEnter={playHoverTick}
                    className={`flex flex-col items-center justify-center py-4 rounded-xl transition-all duration-300 gap-1.5 ${
                      isActive ? "bg-[#D8B36A]/10 text-[#D8B36A] border border-[#D8B36A]/20" : "text-slate-400 hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[9px] tracking-widest font-mono uppercase">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="flex-1 p-6 overflow-y-auto bg-[#08090C] text-slate-300">
              
              {/* Profile Tab */}
              {activeTab === "profile" && (
                <div className="space-y-6">
                  <div className="flex flex-col items-center gap-4 border-b border-white/5 pb-6">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      {profile.avatar ? (
                        <img 
                          src={profile.avatar} 
                          alt="Avatar" 
                          className="w-24 h-24 rounded-full object-cover border-2 border-[#D8B36A]/50 shadow-lg shadow-[#D8B36A]/10" 
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D8B36A]">
                          <User className="w-10 h-10" />
                        </div>
                      )}
                      
                      <div className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Upload className="w-5 h-5 text-white" />
                      </div>
                      
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleAvatarChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                    <span className="text-[10px] tracking-widest text-[#D8B36A] uppercase font-mono">Click to change avatar</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[9px] tracking-widest uppercase font-mono text-slate-500 block mb-1">Display Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => saveProfile({ ...profile, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 focus:border-[#D8B36A]/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] tracking-widest uppercase font-mono text-slate-500 block mb-1">Email Address</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => saveProfile({ ...profile, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 focus:border-[#D8B36A]/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="pt-4 border-t border-white/5">
                      <label className="text-[9px] tracking-widest uppercase font-mono text-slate-500 block mb-2">Account Tier</label>
                      <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-yellow-600/10 border border-[#D8B36A]/20 flex items-center justify-between">
                        <div>
                          <div className="text-white text-xs font-bold font-serif flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#D8B36A]" />
                            {profile.subscription}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-1">Unlimited virtual consultations</div>
                        </div>
                        <button
                          onClick={handleScrollToMemberships}
                          onMouseEnter={playHoverTick}
                          className="px-3 py-1.5 rounded-full bg-[#D8B36A] hover:bg-[#F8E7C5] text-black text-[9px] font-bold tracking-wider font-mono uppercase"
                        >
                          View Plan
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === "notifications" && (
                <div className="space-y-6">
                  <h5 className="text-xs text-white font-bold font-serif uppercase tracking-wider mb-2">Notification Center</h5>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="text-white text-xs font-medium font-sans">General Correspondence</div>
                        <div className="text-[9px] text-slate-500 mt-1 font-mono">Alerts for librarian requests and account activity</div>
                      </div>
                      <button
                        onClick={() => {
                          playClick();
                          saveProfile({
                            ...profile,
                            notifications: { ...profile.notifications, general: !profile.notifications.general }
                          });
                        }}
                        className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                          profile.notifications.general ? "bg-[#D8B36A]" : "bg-white/10"
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          profile.notifications.general ? "translate-x-4" : "translate-x-0"
                        }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="text-white text-xs font-medium font-sans">New Book Arrivals</div>
                        <div className="text-[9px] text-slate-500 mt-1 font-mono">Immediate notices when a rare stardust volume drops</div>
                      </div>
                      <button
                        onClick={() => {
                          playClick();
                          saveProfile({
                            ...profile,
                            notifications: { ...profile.notifications, newBook: !profile.notifications.newBook }
                          });
                        }}
                        className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                          profile.notifications.newBook ? "bg-[#D8B36A]" : "bg-white/10"
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          profile.notifications.newBook ? "translate-x-4" : "translate-x-0"
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Billing/Payment Methods Tab */}
              {activeTab === "billing" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h5 className="text-xs text-white font-bold font-serif uppercase tracking-wider">Payment Options</h5>
                    <button
                      onClick={() => setIsAddingCard(!isAddingCard)}
                      onMouseEnter={playHoverTick}
                      className="text-xs text-[#D8B36A] hover:text-[#F8E7C5] flex items-center gap-1 font-mono tracking-wider uppercase font-bold"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      Add Card
                    </button>
                  </div>

                  {isAddingCard && (
                    <form onSubmit={handleAddCard} className="p-4 rounded-xl bg-white/5 border border-[#D8B36A]/20 space-y-3">
                      <div>
                        <label className="text-[8px] tracking-widest font-mono text-slate-500 block mb-1">CARD NUMBER</label>
                        <input
                          type="text"
                          required
                          maxLength={16}
                          placeholder="4242 4242 4242 4242"
                          value={newCardNumber}
                          onChange={(e) => setNewCardNumber(e.target.value.replace(/\D/g, ""))}
                          className="w-full bg-[#08090C] border border-white/10 focus:border-[#D8B36A]/50 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[8px] tracking-widest font-mono text-slate-500 block mb-1">EXPIRY</label>
                          <input
                            type="text"
                            required
                            maxLength={5}
                            placeholder="MM/YY"
                            value={newCardExpiry}
                            onChange={(e) => setNewCardExpiry(e.target.value)}
                            className="w-full bg-[#08090C] border border-white/10 focus:border-[#D8B36A]/50 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                          />
                        </div>
                        <div className="flex items-end justify-end">
                          <button
                            type="submit"
                            className="w-full px-3 py-1.5 rounded-lg bg-[#D8B36A] text-black font-bold text-[10px] tracking-wider uppercase font-mono"
                          >
                            Save Card
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {profile.paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-slate-400" />
                          <div>
                            <div className="text-white text-xs font-medium font-sans uppercase">
                              {method.type} •••• {method.last4}
                            </div>
                            <div className="text-[9px] text-slate-500 mt-1 font-mono">Expires {method.expiry}</div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveCard(method.id)}
                          onMouseEnter={playHoverTick}
                          className="text-[9px] tracking-wider font-mono text-red-400 hover:text-red-300 uppercase"
                        >
                          Delete
                        </button>
                      </div>
                    ))}

                    {profile.paymentMethods.length === 0 && (
                      <div className="text-center py-6 text-[10px] font-mono text-slate-600">No payment methods stored</div>
                    )}
                  </div>
                </div>
              )}

              {/* Styling Theme Tab */}
              {activeTab === "theme" && (
                <div className="space-y-6">
                  <h5 className="text-xs text-white font-bold font-serif uppercase tracking-wider mb-2">Interactive Themes</h5>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "gold", label: "Stardust Gold", color: "bg-[#D8B36A]" },
                      { id: "emerald", label: "Cyber Emerald", color: "bg-emerald-500" },
                      { id: "ruby", label: "Ruby Crimson", color: "bg-rose-500" }
                    ].map((theme) => (
                      <button
                        key={theme.id}
                        onClick={() => {
                          playClick();
                          handleThemeChange(theme.id as any);
                        }}
                        onMouseEnter={playHoverTick}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-2.5 transition-all duration-300 ${
                          themeAccent === theme.id ? "border-[#D8B36A] bg-[#D8B36A]/5" : "border-white/10 hover:border-white/20 bg-white/5"
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full ${theme.color}`} />
                        <span className="text-[9px] tracking-wider font-mono text-center font-bold">{theme.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/5 space-y-4">
                    <h6 className="text-[10px] tracking-wider font-mono uppercase text-slate-500">Curator Controls</h6>
                    <button
                      onClick={handleResetApp}
                      onMouseEnter={playHoverTick}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 text-xs font-mono tracking-widest uppercase font-bold transition-all duration-300"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Reset Client Progress
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Footer Controls */}
          <div className="p-6 border-t border-white/5 bg-[#0C0D12] flex items-center justify-between">
            <button
              onClick={() => {
                playClick();
                onSignOut();
              }}
              onMouseEnter={playHoverTick}
              className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-red-400 hover:text-red-300 uppercase transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>

            <button
              onClick={onClose}
              onMouseEnter={playHoverTick}
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#D8B36A]/50 text-white hover:text-[#D8B36A] text-[10px] tracking-wider font-mono font-bold uppercase transition-all duration-300"
            >
              Synchronize
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
