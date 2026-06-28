import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KeyRound, ShieldCheck, Clock, ArrowLeft, RefreshCw, Lock, Unlock, Sparkles } from 'lucide-react';
import { User } from '../types';

interface OtpVerificationProps {
  pendingUser: User | null;
  onSuccess: (user: User) => void;
  onBackToLogin: () => void;
  triggerNotification: (type: 'success' | 'error' | 'info', message: string) => void;
}

export default function OtpVerification({
  pendingUser,
  onSuccess,
  onBackToLogin,
  triggerNotification
}: OtpVerificationProps) {
  // We use "777777" as the secret golden key code for Velmora
  const DEFAULT_OTP = "777777";
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Auto-focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
    
    // Welcome notification with the bypass OTP code
    const welcomeTimer = setTimeout(() => {
      triggerNotification('info', `🔑 Velmora Club Secret: Enter code "${DEFAULT_OTP}" to verify.`);
    }, 800);

    return () => clearTimeout(welcomeTimer);
  }, []);

  // Countdown timer for code validity
  useEffect(() => {
    if (timer > 0 && !isUnlocked) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, isUnlocked]);

  const handleChange = (index: number, value: string) => {
    // Only allow single digit numbers
    const cleanValue = value.replace(/[^0-9]/g, '');
    if (!cleanValue) return;

    const newOtp = [...otp];
    newOtp[index] = cleanValue.substring(cleanValue.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (index < 5 && cleanValue) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp];
      
      if (!otp[index] && index > 0) {
        // If current is empty, delete previous and focus it
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        // Delete current
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (!pastedData) return;

    const newOtp = Array(6).fill('');
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    // Focus appropriate input box
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleResend = () => {
    if (isResending || isUnlocked) return;
    setIsResending(true);
    
    setTimeout(() => {
      setTimer(60);
      setIsResending(false);
      triggerNotification('success', `A fresh golden key OTP has been dispatched.`);
      triggerNotification('info', `🔑 Code is still "${DEFAULT_OTP}".`);
      
      // Clear inputs
      setOtp(Array(6).fill(''));
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }, 1200);
  };

  const handleVerify = () => {
    const codeString = otp.join('');
    
    if (codeString.length < 6) {
      triggerNotification('error', 'Please complete the 6-digit golden verification sequence.');
      return;
    }

    setIsVerifying(true);

    // Simulating deep cryptographic unlock sequence
    setTimeout(() => {
      if (codeString === DEFAULT_OTP) {
        setIsVerifying(false);
        setIsUnlocked(true);
        triggerNotification('success', 'Signature matched! Golden library portal is unlocking...');
        
        // Stagger access to allow animations to fully shine
        setTimeout(() => {
          if (pendingUser) {
            onSuccess({
              ...pendingUser,
              loggedIn: true
            });
          } else {
            // Fallback user if none provided
            onSuccess({
              email: 'reader@velmora.com',
              name: 'Amelia Earhart',
              loggedIn: true,
              authType: 'email'
            });
          }
        }, 1800);
      } else {
        setIsVerifying(false);
        triggerNotification('error', 'The combination dial did not align. Invalid verification code.');
        // Highlight inputs in red by clearing them
        setOtp(Array(6).fill(''));
        inputRefs.current[0]?.focus();
      }
    }, 2000);
  };

  // Check if OTP is fully entered
  const isOtpComplete = otp.every(val => val !== '');

  // Circular progress for timer
  const strokeDashoffset = ((60 - timer) / 60) * 220;

  return (
    <div id="otp-container" className="space-y-8 py-4 relative select-none">
      {/* 1. Header & Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToLogin}
          className="flex items-center space-x-2 text-xs text-[#8E8E8E] hover:text-[#C5A059] transition-colors duration-200 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Entrance</span>
        </button>
        <span className="text-[10px] font-mono text-[#C5A059] bg-[#C5A059]/10 px-2.5 py-1 rounded-full border border-[#C5A059]/20 font-bold uppercase tracking-widest">
          Step 2: Authenticate
        </span>
      </div>

      {/* 2. Visual Portal/Dial Indicator - Custom Animation Centerpiece */}
      <div className="flex flex-col items-center justify-center py-4 relative">
        <div className="relative w-36 h-36 flex items-center justify-center">
          
          {/* External Rotating Compass Border */}
          <motion.div
            animate={{ 
              rotate: isVerifying ? 360 : isUnlocked ? 720 : 0 
            }}
            transition={{ 
              duration: isVerifying ? 2 : isUnlocked ? 1.5 : 20, 
              repeat: isUnlocked ? 0 : Infinity, 
              ease: isUnlocked ? "circOut" : "linear" 
            }}
            className="absolute inset-0 border border-dashed border-[#C5A059]/40 rounded-full"
          />

          {/* Golden Ambient Pulsing Glow Circle */}
          <motion.div
            animate={{
              scale: isVerifying ? [1, 1.1, 1] : isUnlocked ? [1, 1.4, 3] : [1, 1.05, 1],
              opacity: isUnlocked ? [0.4, 0.8, 0] : [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: isUnlocked ? 1.2 : 2.5,
              repeat: isUnlocked ? 0 : Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-4 bg-radial-gradient from-[#C5A059]/20 via-transparent to-transparent rounded-full"
          />

          {/* SVG Mystical Geometric Combination Dial */}
          <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] overflow-visible pointer-events-none">
            {/* Compass degree markings */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="72"
                y1="10"
                x2="72"
                y2="15"
                transform={`rotate(${i * 30} 72 72)`}
                stroke="#C5A059"
                strokeWidth={i % 3 === 0 ? "2" : "1"}
                opacity={i % 3 === 0 ? "0.6" : "0.2"}
              />
            ))}
          </svg>

          {/* Lock Core Centerpiece */}
          <motion.div 
            animate={{
              scale: isUnlocked ? 1.15 : 1,
              borderColor: isUnlocked ? '#10B981' : isVerifying ? '#C5A059' : '#1F1F1F'
            }}
            className="w-20 h-20 rounded-full bg-[#121212] border-2 flex items-center justify-center shadow-inner z-10"
          >
            <AnimatePresence mode="wait">
              {isUnlocked ? (
                <motion.div
                  key="unlocked"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-emerald-400 flex flex-col items-center"
                >
                  <Unlock className="h-7 w-7" />
                  <span className="text-[8px] font-mono tracking-wider font-bold uppercase mt-1">OPEN</span>
                </motion.div>
              ) : isVerifying ? (
                <motion.div
                  key="loading"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="text-[#C5A059]"
                >
                  <RefreshCw className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="locked"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-[#8E8E8E] flex flex-col items-center"
                >
                  <Lock className="h-6 w-6" />
                  <span className="text-[8px] font-mono tracking-wider font-bold uppercase mt-1 text-[#8E8E8E]">LOCKED</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Magical golden sparkles on unlock */}
          {isUnlocked && (
            <div className="absolute inset-0 z-20 pointer-events-none">
              <motion.div
                initial={{ opacity: 1, scale: 0 }}
                animate={{ opacity: 0, scale: 2 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 flex items-center justify-center text-[#C5A059]"
              >
                <Sparkles className="h-16 w-16 animate-pulse" />
              </motion.div>
            </div>
          )}
        </div>

        {/* Display Title */}
        <div className="text-center mt-5 space-y-1">
          <h2 className="font-serif font-bold text-2xl text-white tracking-wide">
            {isUnlocked ? "Portal Aligned" : "Library Passcode"}
          </h2>
          <p className="text-[#8E8E8E] text-xs font-sans max-w-xs leading-relaxed">
            {pendingUser ? (
              <>We sent a 6-digit golden passcode to <span className="text-stone-300 font-medium">{pendingUser.email}</span>.</>
            ) : (
              "Complete identity validation to enter the library sanctuary."
            )}
          </p>
        </div>
      </div>

      {/* 3. Glowing Passcode Digits Sequence */}
      <div className="space-y-5">
        <div className="flex justify-between gap-2.5 sm:gap-3">
          {otp.map((digit, i) => (
            <div key={i} className="relative flex-1">
              <input
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={i === 0 ? handlePaste : undefined}
                disabled={isVerifying || isUnlocked}
                className={`w-full h-14 bg-[#121212] rounded-xl border-2 text-center text-lg font-serif font-bold text-white focus:outline-hidden transition-all duration-300 ${
                  isUnlocked 
                    ? 'border-emerald-500/50 bg-emerald-950/15 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.25)]' 
                    : digit 
                    ? 'border-[#C5A059]/60 bg-[#1A1612] shadow-[0_0_8px_rgba(197,160,89,0.15)]' 
                    : 'border-[#1F1F1F] focus:border-[#C5A059]/40'
                }`}
              />
              {/* Underline pulse indicator for empty current slot */}
              {!digit && !isVerifying && !isUnlocked && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-0.5 rounded-full bg-stone-700 animate-pulse" />
              )}
            </div>
          ))}
        </div>

        {/* 4. Timer Circle & Resend Link */}
        <div className="flex items-center justify-between px-1 text-xs">
          {/* Circular Countdown Tracker */}
          <div className="flex items-center space-x-2 text-[#8E8E8E]">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg className="w-8 h-8 transform -rotate-90">
                <circle
                  cx="16"
                  cy="16"
                  r="12"
                  stroke="#1F1F1F"
                  strokeWidth="2"
                  fill="transparent"
                />
                <motion.circle
                  cx="16"
                  cy="16"
                  r="12"
                  stroke="#C5A059"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray="75"
                  strokeDashoffset={((60 - timer) / 60) * 75}
                  className="transition-all duration-1000"
                />
              </svg>
              <span className="absolute text-[9px] font-mono font-bold text-[#C5A059]">{timer}</span>
            </div>
            <span className="font-sans">Passcode validity window</span>
          </div>

          {/* Action Trigger for Resending */}
          <button
            onClick={handleResend}
            disabled={isResending || isUnlocked}
            className={`flex items-center space-x-1.5 font-mono text-[10px] uppercase tracking-wider font-bold transition-all duration-200 ${
              isResending || isUnlocked
                ? 'text-stone-600 cursor-not-allowed' 
                : 'text-[#C5A059] hover:text-white cursor-pointer hover:underline'
            }`}
          >
            <RefreshCw className={`h-3 w-3 ${isResending ? 'animate-spin' : ''}`} />
            <span>{isResending ? 'Resending...' : 'Resend Key'}</span>
          </button>
        </div>
      </div>

      {/* 5. Entrance Verification Button */}
      {isUnlocked ? (
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full py-4 rounded-xl font-serif font-bold text-sm tracking-wide bg-emerald-600 border border-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center space-x-2 cursor-pointer"
          disabled
        >
          <ShieldCheck className="h-5 w-5" />
          <span>Permission Granted. Entering...</span>
        </motion.button>
      ) : isVerifying ? (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full py-4 rounded-xl font-serif font-bold text-sm tracking-wide bg-[#1A1612] border border-[#C5A059]/30 text-[#C5A059] flex items-center justify-center space-x-2 cursor-not-allowed"
          disabled
        >
          <RefreshCw className="h-4 w-4 animate-spin" />
          <span>Checking Alignment...</span>
        </motion.button>
      ) : (
        <button
          onClick={handleVerify}
          disabled={!isOtpComplete}
          className="otp-animated-button w-full cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"></path>
          </svg>
          <span className="text-content">
            <KeyRound className="h-4 w-4" />
            <span>Unlock Velmora Portal</span>
          </span>
          <span className="circle"></span>
          <svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"></path>
          </svg>
        </button>
      )}
    </div>
  );
}
