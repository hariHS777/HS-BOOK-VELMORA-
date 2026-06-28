"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Sparkles, CreditCard, Smartphone, CheckCircle, ShieldCheck, Lock, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import { useAudioSystem } from "@/context/AudioContext";

interface CheckoutItem {
  title: string;
  price: string;
  subtitle?: string;
}

interface StoreAndCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCheckoutItem?: CheckoutItem | null;
}

const STORE_BOOKS = [
  {
    id: "book-1",
    title: "Whispers of the Starry Night",
    author: "Aurelia Vance",
    price: "$45.00",
    coverColor: "from-[#D8B36A] via-[#9A7B38] to-[#4A3810]",
    tag: "SILK BOUND",
  },
  {
    id: "book-2",
    title: "Philosophy of the Wave",
    author: "Kieran Voss",
    price: "$72.00",
    coverColor: "from-[#A7D8FF] via-[#3B7BA8] to-[#142A3E]",
    tag: "GOLD EMBOSSED",
  },
  {
    id: "book-3",
    title: "Neural Symphony & Starlight",
    author: "Elena Rostova",
    price: "$88.00",
    coverColor: "from-[#F8E7C5] via-[#B58D3D] to-[#2D220A]",
    tag: "COLLECTOR I",
  },
  {
    id: "book-4",
    title: "Cosmic Cartography: Volume X",
    author: "Dr. Aris Thorne",
    price: "$120.00",
    coverColor: "from-[#9333EA] via-[#4C1D95] to-[#1E1B4B]",
    tag: "HEIRLOOM EDITION",
  },
];

export default function StoreAndCheckoutModal({
  isOpen,
  onClose,
  initialCheckoutItem = null,
}: StoreAndCheckoutModalProps) {
  const { playClick, playHoverTick } = useAudioSystem();

  // State management
  const [checkoutItem, setCheckoutItem] = useState<CheckoutItem | null>(initialCheckoutItem);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({ "book-1": true });
  const [paymentMethod, setPaymentMethod] = useState<"gpay" | "phonepe" | "card">("gpay");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Card details state
  const [cardDetails, setCardDetails] = useState({
    fullName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    email: "",
  });

  // Sync initial prop when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setCheckoutItem(initialCheckoutItem || null);
      setIsProcessing(false);
      setIsSuccess(false);
    }
  }, [isOpen, initialCheckoutItem]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    setFavorites((prev) => {
      const next = !prev[id];
      if (next) {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.6 },
          colors: ["#D8B36A", "#F8E7C5", "#FF6B6B"],
        });
      }
      return { ...prev, [id]: next };
    });
  };

  const handleStartPurchase = (book: typeof STORE_BOOKS[0]) => {
    playClick();
    setCheckoutItem({
      title: book.title,
      price: book.price,
      subtitle: book.tag,
    });
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();

    if (paymentMethod === "card") {
      if (!cardDetails.fullName || !cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvv) {
        alert("Please fill in all required customer card details.");
        return;
      }
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ["#D8B36A", "#F8E7C5", "#4ADE80", "#FFFFFF"],
      });
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 select-none overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050608]/90 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 30 }}
          className="relative w-full max-w-3xl bg-[#0A0B0E] border border-[#D8B36A]/40 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden z-10 my-auto"
        >
          {/* Top ambient gold lighting glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-64 bg-[#D8B36A]/15 rounded-full blur-[100px] pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            onMouseEnter={playHoverTick}
            className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white/5 hover:bg-[#D8B36A] hover:text-black text-slate-400 flex items-center justify-center transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </button>

          {/* MODE A: STORE & FAVORITES SHOWCASE */}
          {!checkoutItem && (
            <div className="p-8 md:p-12">
              <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
                <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase flex items-center justify-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" /> EXCLUSIVE VAULT ACCESS
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-white tracking-wide uppercase">
                  HEIRLOOM STORE & FAVORITES
                </h2>
                <p className="text-xs text-slate-400 font-light">
                  Browse physical collectors editions. Click the heart to favorite your celestial choices or initiate immediate purchase.
                </p>
              </div>

              {/* Books Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {STORE_BOOKS.map((book) => {
                  const isFav = !!favorites[book.id];
                  return (
                    <div
                      key={book.id}
                      className="group relative bg-white/[0.02] border border-white/10 hover:border-[#D8B36A]/50 rounded-2xl p-5 flex gap-4 items-center transition-all duration-300 hover:shadow-[0_10px_25px_rgba(216,179,106,0.1)]"
                    >
                      {/* Miniature Book Spine/Cover */}
                      <div className={`w-16 h-24 rounded bg-gradient-to-br ${book.coverColor} flex flex-col justify-between p-2 shadow-md shrink-0 border border-white/20`}>
                        <span className="text-[6px] font-mono text-white/80 tracking-widest">{book.tag}</span>
                        <div className="w-full h-[1px] bg-white/30 my-auto" />
                        <span className="font-serif text-[8px] text-[#F8E7C5] leading-tight italic">{book.title}</span>
                      </div>

                      {/* Details & Actions */}
                      <div className="flex-1 flex flex-col justify-between h-24 py-0.5">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-serif text-sm text-white font-medium line-clamp-1 group-hover:text-[#F8E7C5] transition-colors">
                              {book.title}
                            </h3>
                            {/* Favorite Heart Toggle */}
                            <button
                              onClick={(e) => toggleFavorite(book.id, e)}
                              onMouseEnter={playHoverTick}
                              className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                              title="Add to Favorites"
                            >
                              <Heart
                                className={`w-4 h-4 transition-all duration-300 ${
                                  isFav ? "fill-[#FF6B6B] text-[#FF6B6B] scale-110" : "text-slate-500 hover:text-white"
                                }`}
                              />
                            </button>
                          </div>
                          <p className="text-[10px] font-mono text-slate-400 uppercase">{book.author}</p>
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                          <span className="font-display text-base font-bold text-[#D8B36A]">{book.price}</span>
                          
                          <button
                            onClick={() => handleStartPurchase(book)}
                            onMouseEnter={playHoverTick}
                            className="px-3.5 py-1.5 rounded bg-[#D8B36A] hover:bg-[#F8E7C5] text-black font-mono text-[9px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-1"
                          >
                            <span>BUY</span> <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-xs text-slate-500 font-mono">
                <span>FAVORITES SAVED: {Object.values(favorites).filter(Boolean).length} ITEMS</span>
                <span className="flex items-center gap-1.5 text-[#D8B36A]">
                  <ShieldCheck className="w-4 h-4" /> 100% HEIRLOOM GUARANTEED
                </span>
              </div>
            </div>
          )}

          {/* MODE B: PAYMENT GATEWAY OPTIONS & CHECKOUT */}
          {checkoutItem && (
            <div className="p-8 md:p-12">
              {/* Back to store link if opened from store */}
              {!initialCheckoutItem && !isSuccess && !isProcessing && (
                <button
                  onClick={() => {
                    playClick();
                    setCheckoutItem(null);
                  }}
                  onMouseEnter={playHoverTick}
                  className="text-[10px] font-mono text-[#D8B36A] hover:underline mb-6 block tracking-widest uppercase"
                >
                  ← BACK TO VAULT STORE
                </button>
              )}

              {isSuccess ? (
                /* Celebratory Success View */
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
                  <div className="w-20 h-20 bg-emerald-500/20 border border-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase">
                      STATIONS ALIGNED & THREAD TRACED
                    </span>
                    <h3 className="font-serif text-3xl text-white uppercase">PAYMENT SUCCESSFUL</h3>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      Your transaction for <strong className="text-[#F8E7C5]">{checkoutItem.title}</strong> ({checkoutItem.price}) has been securely encrypted into the starlight registry.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-10 py-4 bg-[#D8B36A] hover:bg-[#F8E7C5] text-black font-display text-xs font-bold tracking-widest uppercase rounded-full transition-all shadow-lg"
                  >
                    RETURN TO READING ROOM
                  </button>
                </motion.div>
              ) : isProcessing ? (
                /* Processing Spinner View */
                <div className="text-center py-20 space-y-6">
                  <div className="w-16 h-16 border-4 border-[#D8B36A]/20 border-t-[#D8B36A] rounded-full animate-spin mx-auto" />
                  <div className="space-y-1">
                    <h4 className="font-serif text-xl text-white uppercase tracking-wider">CONNECTING TO {paymentMethod.toUpperCase()} GATEWAY</h4>
                    <p className="text-xs font-mono text-slate-400 tracking-widest">VERIFYING CUSTOMER CREDENTIALS...</p>
                  </div>
                </div>
              ) : (
                /* Payment Selection Form */
                <form onSubmit={handlePay} className="space-y-8">
                  {/* Item Summary Header */}
                  <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] font-mono text-[#D8B36A] tracking-widest uppercase block">
                        {checkoutItem.subtitle || "PURCHASE AUTHORIZATION"}
                      </span>
                      <h3 className="font-serif text-lg text-white font-medium mt-0.5">{checkoutItem.title}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block">TOTAL AMOUNT</span>
                      <span className="font-display text-2xl font-bold text-[#F8E7C5]">{checkoutItem.price}</span>
                    </div>
                  </div>

                  {/* Payment Method Selector Tabs */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono text-slate-400 tracking-[0.2em] uppercase block font-semibold">
                      SELECT PAYMENT METHOD
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {/* GPay Option */}
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setPaymentMethod("gpay");
                        }}
                        onMouseEnter={playHoverTick}
                        className={`py-3.5 px-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
                          paymentMethod === "gpay"
                            ? "bg-[#D8B36A]/15 border-[#D8B36A] text-white shadow-[0_0_15px_rgba(216,179,106,0.2)]"
                            : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/30"
                        }`}
                      >
                        <Smartphone className="w-5 h-5 text-blue-400" />
                        <span className="text-[11px] font-bold tracking-wider">Google Pay</span>
                      </button>

                      {/* PhonePe Option */}
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setPaymentMethod("phonepe");
                        }}
                        onMouseEnter={playHoverTick}
                        className={`py-3.5 px-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
                          paymentMethod === "phonepe"
                            ? "bg-[#D8B36A]/15 border-[#D8B36A] text-white shadow-[0_0_15px_rgba(216,179,106,0.2)]"
                            : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/30"
                        }`}
                      >
                        <Smartphone className="w-5 h-5 text-purple-400" />
                        <span className="text-[11px] font-bold tracking-wider">PhonePe</span>
                      </button>

                      {/* Card Option */}
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setPaymentMethod("card");
                        }}
                        onMouseEnter={playHoverTick}
                        className={`py-3.5 px-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
                          paymentMethod === "card"
                            ? "bg-[#D8B36A]/15 border-[#D8B36A] text-white shadow-[0_0_15px_rgba(216,179,106,0.2)]"
                            : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/30"
                        }`}
                      >
                        <CreditCard className="w-5 h-5 text-[#D8B36A]" />
                        <span className="text-[11px] font-bold tracking-wider">Card Payment</span>
                      </button>
                    </div>
                  </div>

                  {/* Payment Form Content */}
                  <div className="bg-black/50 border border-white/5 rounded-2xl p-6">
                    {paymentMethod === "gpay" || paymentMethod === "phonepe" ? (
                      /* UPI Interface */
                      <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                        <div className="w-32 h-32 bg-white rounded-xl p-2.5 flex items-center justify-center shrink-0 shadow-lg">
                          {/* Simulated QR graphic */}
                          <div className="w-full h-full border-4 border-dashed border-black/80 rounded flex flex-col items-center justify-center bg-slate-100">
                            <Smartphone className="w-8 h-8 text-black mb-1 animate-pulse" />
                            <span className="text-[7px] font-mono text-black font-bold uppercase">SCAN UPI QR</span>
                          </div>
                        </div>
                        <div className="space-y-3 flex-1">
                          <h4 className="font-serif text-base text-white">
                            Pay with {paymentMethod === "gpay" ? "Google Pay" : "PhonePe"} UPI
                          </h4>
                          <p className="text-xs text-slate-400 font-light leading-relaxed">
                            Scan the secure QR code using your mobile app or enter your UPI ID below to complete immediate verification.
                          </p>
                          <input
                            type="text"
                            placeholder="username@okaxis / 9876543210@ybl"
                            className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D8B36A] transition-colors font-mono"
                          />
                        </div>
                      </div>
                    ) : (
                      /* Customer Details Card Form */
                      <div className="space-y-4">
                        <span className="text-[10px] font-mono text-[#D8B36A] tracking-widest uppercase font-semibold block border-b border-white/10 pb-2">
                          ENTER CUSTOMER CARD DETAILS
                        </span>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-slate-400 uppercase">Cardholder Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="S HARISH / AURELIA VANCE"
                            value={cardDetails.fullName}
                            onChange={(e) => setCardDetails({ ...cardDetails, fullName: e.target.value })}
                            className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D8B36A] uppercase font-mono tracking-wider"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-slate-400 uppercase">Card Number</label>
                          <div className="relative">
                            <input
                              type="text"
                              required
                              maxLength={19}
                              placeholder="4532 •••• •••• 8892"
                              value={cardDetails.cardNumber}
                              onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                              className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D8B36A] font-mono tracking-widest pl-10"
                            />
                            <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono text-slate-400 uppercase">Expiry Date</label>
                            <input
                              type="text"
                              required
                              maxLength={5}
                              placeholder="MM/YY"
                              value={cardDetails.expiry}
                              onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                              className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D8B36A] font-mono text-center tracking-widest"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono text-slate-400 uppercase">CVV / Security Code</label>
                            <div className="relative">
                              <input
                                type="password"
                                required
                                maxLength={4}
                                placeholder="•••"
                                value={cardDetails.cvv}
                                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                                className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D8B36A] font-mono text-center tracking-widest"
                              />
                              <Lock className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-3" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-slate-400 uppercase">Email for Starlight Receipt</label>
                          <input
                            type="email"
                            required
                            placeholder="customer@theline.com"
                            value={cardDetails.email}
                            onChange={(e) => setCardDetails({ ...cardDetails, email: e.target.value })}
                            className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D8B36A] font-sans"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    onMouseEnter={playHoverTick}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D8B36A] via-[#F8E7C5] to-[#D8B36A] hover:opacity-95 text-black font-display text-xs font-bold tracking-[0.25em] uppercase shadow-[0_0_25px_rgba(216,179,106,0.3)] transition-all duration-300 transform active:scale-98"
                  >
                    AUTHORIZE & TRACE {paymentMethod.toUpperCase()} PAYMENT ({checkoutItem.price})
                  </button>

                  <div className="flex justify-center items-center gap-2 text-[10px] font-mono text-slate-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D8B36A]" />
                    <span>256-BIT SSL ENCRYPTED COGNITIVE PROTOCOL</span>
                  </div>
                </form>
              )}
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
