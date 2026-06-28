import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ShieldCheck, KeyRound, CheckCircle2, ArrowLeft, Loader2, RefreshCw } from 'lucide-react';
import { RecoveryStep } from '../types';

interface RecoveryFlowProps {
  onBackToLogin: () => void;
  onSuccessNotification: (message: string) => void;
}

export default function RecoveryFlow({ onBackToLogin, onSuccessNotification }: RecoveryFlowProps) {
  const [step, setStep] = useState<RecoveryStep>('request');
  const [email, setEmail] = useState('reader@velmora.com');
  const [code, setCode] = useState<string[]>(['1', '2', '3', '4', '5', '6']);
  const [newPassword, setNewPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [generatedCode, setGeneratedCode] = useState('123456'); // Mock generated code
  const [error, setError] = useState('');

  const codeInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Resend code timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'verify' && countdown > 0) {
      timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, countdown]);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate sending recovery code
    setTimeout(() => {
      setIsLoading(false);
      // Generate a mock code for the user to see & use (so they can successfully pass the step)
      const mockCode = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(mockCode);
      setStep('verify');
      setCountdown(60);
    }, 1500);
  };

  const handleCodeChange = (index: number, value: string) => {
    if (/[^0-9]/.test(value)) return; // Only allow digits
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError('');

    // Auto-focus next input
    if (value !== '' && index < 5) {
      codeInputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      // Focus previous input on backspace
      codeInputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = code.join('');
    
    if (enteredCode.length < 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }

    setIsLoading(true);
    setError('');

    setTimeout(() => {
      setIsLoading(false);
      if (enteredCode === generatedCode || enteredCode === '123456') {
        setStep('reset');
      } else {
        setError('Invalid security code. Please try again or resend.');
      }
    }, 1200);
  };

  const handleResendCode = () => {
    if (countdown > 0 || isLoading) return;
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      setIsLoading(false);
      const mockCode = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(mockCode);
      setCountdown(60);
      setCode(Array(6).fill(''));
      setError('');
    }, 1000);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    setError('');

    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
    }, 1500);
  };

  const handleFinalize = () => {
    onSuccessNotification('Your password has been reset successfully. Please log in with your new credentials.');
    onBackToLogin();
  };

  // Password Strength Calculator
  const getPasswordStrength = () => {
    if (!newPassword) return { label: 'None', width: 'w-0', color: 'bg-stone-200' };
    let score = 0;
    if (newPassword.length >= 6) score++;
    if (/[A-Z]/.test(newPassword)) score++;
    if (/[0-9]/.test(newPassword)) score++;
    if (/[^A-Za-z0-9]/.test(newPassword)) score++;

    switch (score) {
      case 1: return { label: 'Weak', width: 'w-1/4', color: 'bg-red-400' };
      case 2: return { label: 'Fair', width: 'w-2/4', color: 'bg-amber-400' };
      case 3: return { label: 'Good', width: 'w-3/4', color: 'bg-emerald-400' };
      case 4: return { label: 'Strong', width: 'w-full', color: 'bg-emerald-600' };
      default: return { label: 'Weak', width: 'w-1/4', color: 'bg-red-400' };
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Back to login button */}
      {step !== 'success' && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBackToLogin}
          className="flex items-center text-xs font-semibold text-[#8E8E8E] hover:text-white mb-6 transition-colors duration-200 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5" />
          Back to Log In
        </motion.button>
      )}

      <AnimatePresence mode="wait">
        {step === 'request' && (
          <motion.div
            key="request"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-serif font-bold tracking-tight text-[#E0D8D0] mb-2">
              Recover Password
            </h2>
            <p className="text-sm text-[#8E8E8E] mb-6 font-sans">
              No worries! Enter your email and we'll send a 6-digit verification code to reset your password.
            </p>

            <form onSubmit={handleRequestSubmit} className="space-y-6">
              <div>
                <label htmlFor="recovery-email" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-stone-600" />
                  </div>
                  <input
                    id="recovery-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className="block w-full pl-10 pr-4 py-3.5 border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] placeholder-[#444] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/10 focus:border-[#C5A059] hover:border-stone-700 transition-all duration-300 text-sm font-sans"
                    placeholder="reader@velmora.com"
                  />
                </div>
              </div>

              {error && (
                <div className="text-xs text-red-400 font-medium font-sans">
                  {error}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg shadow-[#C5A059]/5 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A] bg-[#C5A059] hover:bg-[#D4B374] focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-[#C5A059] transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#0A0A0A]" />
                    Sending Code...
                  </>
                ) : (
                  'Send Reset Code'
                )}
              </motion.button>
            </form>
          </motion.div>
        )}

        {step === 'verify' && (
          <motion.div
            key="verify"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-serif font-bold tracking-tight text-[#E0D8D0] mb-2">
              Verification Code
            </h2>
            <p className="text-sm text-[#8E8E8E] mb-4 font-sans">
              We've sent a 6-digit verification code to <span className="font-semibold text-[#E0D8D0]">{email}</span>.
            </p>

            {/* Info notice containing the mock code */}
            <div className="p-4 bg-[#1A1612] border border-[#C5A059]/20 rounded-lg mb-6 text-xs text-[#C5A059] flex items-start space-x-2.5 font-sans">
              <ShieldCheck className="h-4.5 w-4.5 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block mb-0.5 uppercase tracking-wider text-[10px]">Verification code simulated</span>
                For development testing, please use the sent code: <span className="font-mono bg-[#2A2015] px-1.5 py-0.5 rounded font-bold text-[#E0D8D0] tracking-wider">{generatedCode}</span> (or 123456).
              </div>
            </div>

            <form onSubmit={handleVerifySubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] mb-3 text-center font-sans font-medium">
                  Enter 6-Digit Code
                </label>
                <div className="flex justify-between gap-2 max-w-xs mx-auto">
                  {code.map((num, i) => (
                    <input
                      key={i}
                      ref={(el) => { codeInputsRef.current[i] = el; }}
                      type="text"
                      maxLength={1}
                      pattern="[0-9]*"
                      inputMode="numeric"
                      value={num}
                      onChange={(e) => handleCodeChange(i, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(i, e)}
                      className="w-11 h-12 text-center text-lg font-bold font-mono border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/15 focus:border-[#C5A059] transition-all duration-300"
                    />
                  ))}
                </div>
              </div>

              {error && (
                <div className="text-xs text-red-400 font-medium text-center font-sans">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg shadow-[#C5A059]/5 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A] bg-[#C5A059] hover:bg-[#D4B374] focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-[#C5A059] transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#0A0A0A]" />
                      Verifying Code...
                    </>
                  ) : (
                    'Verify Code'
                  )}
                </motion.button>

                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    disabled={countdown > 0 || isLoading}
                    onClick={handleResendCode}
                    className="inline-flex items-center text-xs font-semibold text-[#C5A059] hover:text-[#D4B374] disabled:text-stone-600 transition-colors duration-200 py-1 cursor-pointer"
                  >
                    <RefreshCw className={`h-3 w-3 mr-1.5 ${isLoading ? 'animate-spin' : ''}`} />
                    {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend Code'}
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        )}

        {step === 'reset' && (
          <motion.div
            key="reset"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-serif font-bold tracking-tight text-[#E0D8D0] mb-2">
              Set New Password
            </h2>
            <p className="text-sm text-[#8E8E8E] mb-6 font-sans">
              Security is key. Choose a strong new password to protect your Velmora account.
            </p>

            <form onSubmit={handleResetSubmit} className="space-y-6">
              <div>
                <label htmlFor="new-password" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <KeyRound className="h-4 w-4 text-stone-600" />
                  </div>
                  <input
                    id="new-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => { setNewPassword(e.target.value); setError(''); }}
                    className="block w-full pl-10 pr-4 py-3.5 border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] placeholder-[#444] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/10 focus:border-[#C5A059] hover:border-stone-700 transition-all duration-300 text-sm font-sans"
                    placeholder="••••••••"
                  />
                </div>

                {/* Password strength indicator */}
                {newPassword && (
                  <div className="mt-2.5">
                    <div className="flex justify-between items-center text-xs mb-1 font-sans">
                      <span className="text-[#8E8E8E] font-medium">Password strength:</span>
                      <span className={`font-semibold ${
                        strength.label === 'Weak' ? 'text-red-400' :
                        strength.label === 'Fair' ? 'text-amber-400' :
                        'text-emerald-400'
                      }`}>{strength.label}</span>
                    </div>
                    <div className="h-1.5 w-full bg-stone-900 rounded-full overflow-hidden">
                      <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300`} />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirm-password" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <KeyRound className="h-4 w-4 text-stone-600" />
                  </div>
                  <input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                    className="block w-full pl-10 pr-4 py-3.5 border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] placeholder-[#444] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/10 focus:border-[#C5A059] hover:border-stone-700 transition-all duration-300 text-sm font-sans"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  id="show-passwords"
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="h-4 w-4 text-[#C5A059] focus:ring-[#C5A059]/40 bg-[#121212] border-[#2A2A2A] rounded-md cursor-pointer accent-[#C5A059]"
                />
                <label htmlFor="show-passwords" className="ml-2.5 text-xs text-[#8E8E8E] font-medium font-sans cursor-pointer select-none">
                  Show Passwords
                </label>
              </div>

              {error && (
                <div className="text-xs text-red-400 font-medium font-sans">
                  {error}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg shadow-[#C5A059]/5 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A] bg-[#C5A059] hover:bg-[#D4B374] focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-[#C5A059] transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#0A0A0A]" />
                    Resetting Password...
                  </>
                ) : (
                  'Confirm New Password'
                )}
              </motion.button>
            </form>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-[#121212] border-2 border-[#C5A059]/30 text-[#C5A059] mb-6 shadow-md">
              <CheckCircle2 className="h-9 w-9 animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-serif font-bold tracking-tight text-[#E0D8D0] mb-2">
              Password Changed!
            </h2>
            <p className="text-sm text-[#8E8E8E] mb-8 font-sans max-w-sm mx-auto">
              Your security details have been safely updated. You can now log in using your new password.
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleFinalize}
              className="w-full py-4 px-4 border border-transparent rounded-lg shadow-lg shadow-[#C5A059]/5 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A] bg-[#C5A059] hover:bg-[#D4B374] focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-[#C5A059] transition-all duration-300 cursor-pointer"
            >
              Return to Log In
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
