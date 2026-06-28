import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, KeyRound, Eye, EyeOff, Loader2 } from 'lucide-react';
import ShinyText from './ShinyText';

interface LoginFormProps {
  onSuccess: (email: string, name: string) => void;
  onForgotPassword: () => void;
  onGoToSignup: () => void;
}

export default function LoginForm({ onSuccess, onForgotPassword, onGoToSignup }: LoginFormProps) {
  const [email, setEmail] = useState('reader@velmora.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate database authentication
    setTimeout(() => {
      setIsLoading(false);
      // Create a nice name based on user email prefix, or default
      const prefix = email.split('@')[0];
      const name = prefix.charAt(0).toUpperCase() + prefix.slice(1);
      
      onSuccess(email, name);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div>
        <h2 className="text-3xl font-serif font-bold tracking-tight text-[#E0D8D0] mb-2">
          <ShinyText text="Welcome back" speed={3} color="#E0D8D0" shineColor="#ffffff" />
        </h2>
        <p className="text-sm text-[#8E8E8E] mb-8 font-sans">
          Step back into Velmora to resume your reading journey.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Address */}
        <div>
          <label htmlFor="login-email" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Mail className="h-4 w-4 text-stone-600" />
            </div>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className="block w-full pl-10 pr-4 py-3.5 border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] placeholder-[#444] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/10 focus:border-[#C5A059] hover:border-stone-700 transition-all duration-300 text-sm font-sans"
              placeholder="reader@velmora.com"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="login-password" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 font-sans font-medium">
              Password
            </label>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onForgotPassword}
              className="text-[10px] uppercase tracking-widest text-[#C5A059] hover:text-[#D4B374] hover:underline transition-colors duration-200 cursor-pointer font-sans font-semibold"
            >
              Forgot password?
            </motion.button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <KeyRound className="h-4 w-4 text-stone-600" />
            </div>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className="block w-full pl-10 pr-10 py-3.5 border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] placeholder-[#444] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/10 focus:border-[#C5A059] hover:border-stone-700 transition-all duration-300 text-sm font-sans"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-500 hover:text-stone-300 cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Keep signed in & error */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 text-[#C5A059] focus:ring-[#C5A059]/40 bg-[#121212] border-[#2A2A2A] rounded-md cursor-pointer accent-[#C5A059]"
            />
            <label htmlFor="remember-me" className="ml-2.5 text-xs text-[#8E8E8E] font-medium font-sans cursor-pointer select-none">
              Keep me signed in
            </label>
          </div>
        </div>

        {error && (
          <div className="text-xs text-red-400 font-medium font-sans">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="group relative w-full py-4 rounded-lg bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 text-black font-bold tracking-wider uppercase text-sm hover:from-yellow-500 hover:via-amber-600 hover:to-yellow-700 transform hover:rotate-1 transition-all duration-300 ease-out shadow-[0_0_20px_rgba(251,191,36,0.5)] hover:shadow-[0_0_30px_rgba(251,191,36,0.7)] active:scale-90 overflow-hidden before:absolute before:inset-0 before:rounded-lg before:border-2 before:border-amber-400/50 before:transition-all before:duration-300 hover:before:border-amber-300 hover:before:scale-105 disabled:opacity-50 flex items-center justify-center cursor-pointer"
        >
          <span className="flex items-center gap-2 relative z-10">
            {isLoading ? (
              <Loader2 className="animate-spin h-5 w-5 text-black animate-infinite" />
            ) : (
              <svg stroke="currentColor" fill="none" viewBox="0 0 24 24" className="w-5 h-5">
                <path
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
                ></path>
              </svg>
            )}
            {isLoading ? 'Verifying Credentials...' : 'Enter The Library'}
            {!isLoading && (
              <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2"
              >
                <path
                  d="M5 12h14m-7-7l7 7-7 7"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                ></path>
              </svg>
            )}
          </span>
          <div
            className="absolute inset-0 rounded-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300 bg-gradient-to-tl from-amber-200/40 via-transparent to-transparent"
          ></div>
          <div
            className="absolute -left-full top-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-[200%] transition-transform duration-700 ease-out"
          ></div>
        </button>
      </form>

      {/* Switch to Signup */}
      <div className="text-center mt-8">
        <p className="sans text-[11px] text-[#8E8E8E]">
          Don't have an account?{' '}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGoToSignup}
            className="text-[#C5A059] font-medium hover:underline ml-1 transition-colors duration-200 cursor-pointer animate-none"
          >
            Create one today.
          </motion.button>
        </p>
      </div>
    </div>
  );
}
