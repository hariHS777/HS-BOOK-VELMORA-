import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, KeyRound, Eye, EyeOff, Loader2 } from 'lucide-react';

interface SignupFormProps {
  onSuccess: (email: string, name: string) => void;
  onGoToLogin: () => void;
}

export default function SignupForm({ onSuccess, onGoToLogin }: SignupFormProps) {
  const [name, setName] = useState('Amelia Earhart');
  const [email, setEmail] = useState('reader@velmora.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (!acceptTerms) {
      setError('You must accept the Terms and Conditions.');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate account creation
    setTimeout(() => {
      setIsLoading(false);
      onSuccess(email, name);
    }, 1500);
  };

  // Password Strength Calculator
  const getPasswordStrength = () => {
    if (!password) return { label: 'None', width: 'w-0', color: 'bg-stone-250' };
    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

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
      <div>
        <h2 className="text-3xl font-serif font-bold tracking-tight text-[#E0D8D0] mb-2">
          Create account
        </h2>
        <p className="text-sm text-[#8E8E8E] mb-8 font-sans">
          Join the Velmora literary club to unlock private bookshelves, reading logs, and curated digests.
        </p>
      </div>

      <form onSubmit={handleSignup} className="space-y-6">
        {/* Full Name */}
        <div>
          <label htmlFor="signup-name" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-stone-600" />
            </div>
            <input
              id="signup-name"
              type="text"
              required
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              className="block w-full pl-10 pr-4 py-3.5 border border-[#2A2A2A] rounded-lg bg-[#121212] text-[#E0D8D0] placeholder-[#444] focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]/10 focus:border-[#C5A059] hover:border-stone-700 transition-all duration-300 text-sm font-sans"
              placeholder="Amelia Earhart"
            />
          </div>
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="signup-email" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Mail className="h-4 w-4 text-stone-600" />
            </div>
            <input
              id="signup-email"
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
          <label htmlFor="signup-password" className="block text-[10px] uppercase tracking-widest text-[#8E8E8E] ml-1 mb-2 font-sans font-medium">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <KeyRound className="h-4 w-4 text-stone-600" />
            </div>
            <input
              id="signup-password"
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

          {/* Password strength indicator */}
          {password && (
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

        {/* Accept terms */}
        <div className="flex items-start">
          <input
            id="accept-terms"
            type="checkbox"
            required
            checked={acceptTerms}
            onChange={(e) => { setAcceptTerms(e.target.checked); setError(''); }}
            className="h-4 w-4 text-[#C5A059] focus:ring-[#C5A059]/40 bg-[#121212] border-[#2A2A2A] rounded-md mt-0.5 cursor-pointer accent-[#C5A059]"
          />
          <label htmlFor="accept-terms" className="ml-2.5 text-xs text-[#8E8E8E] font-medium font-sans cursor-pointer select-none leading-normal">
            I agree to the <span className="text-[#C5A059] hover:underline font-semibold">Terms of Service</span> and{' '}
            <span className="text-[#C5A059] hover:underline font-semibold">Privacy Policy</span>, including literary cookie curation.
          </label>
        </div>

        {error && (
          <div className="text-xs text-red-400 font-medium font-sans">
            {error}
          </div>
        )}

        {/* Submit */}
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
              Creating Club Account...
            </>
          ) : (
            'Join the Club'
          )}
        </motion.button>
      </form>

      {/* Switch to Login */}
      <div className="text-center mt-8">
        <p className="sans text-[11px] text-[#8E8E8E]">
          Already a reader?{' '}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGoToLogin}
            className="text-[#C5A059] font-medium hover:underline ml-1 transition-colors duration-200 cursor-pointer"
          >
            Sign In here.
          </motion.button>
        </p>
      </div>
    </div>
  );
}
