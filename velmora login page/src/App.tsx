/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, AlertCircle, CheckCircle2, Info, X, Heart, Star, Compass } from 'lucide-react';

import { AuthScreen, User, Notification } from './types';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import RecoveryFlow from './components/RecoveryFlow';
import SocialLogin from './components/SocialLogin';
import BookstoreDashboard from './components/BookstoreDashboard';
import ThreeDBackground from './components/ThreeDBackground';
import ThreeDTiltCard from './components/ThreeDTiltCard';
import OtpVerification from './components/OtpVerification';

export default function App() {
  const [screen, setScreen] = useState<AuthScreen>('login');
  const [user, setUser] = useState<User | null>(null);
  const [pendingUser, setPendingUser] = useState<User | null>(null);
  const [notification, setNotification] = useState<Notification | null>(null);

  // Clear notifications after a timeout
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const triggerNotification = (type: 'success' | 'error' | 'info', message: string) => {
    setNotification({ type, message });
  };

  const handleLoginSuccess = (email: string, name: string) => {
    const loggedUser: User = { email, name, loggedIn: false, authType: 'email' };
    setPendingUser(loggedUser);
    setScreen('otp');
    triggerNotification('success', `Authentication initiated. Golden key OTP sent to ${email}.`);
  };

  const handleSocialSuccess = (email: string, name: string, platform: 'google' | 'apple' | 'github' | 'facebook') => {
    const loggedUser: User = { email, name, loggedIn: false, authType: platform };
    setPendingUser(loggedUser);
    setScreen('otp');
    triggerNotification('success', `Social connection verified. MFA OTP sent to ${email}.`);
  };

  const handleSignupSuccess = (email: string, name: string) => {
    const loggedUser: User = { email, name, loggedIn: false, authType: 'email' };
    setPendingUser(loggedUser);
    setScreen('otp');
    triggerNotification('success', `Literary membership created. OTP sent to ${email}.`);
  };

  const handleOtpSuccess = (finalUser: User) => {
    setUser(finalUser);
    setPendingUser(null);
    triggerNotification('success', `Welcome to Velmora, ${finalUser.name || finalUser.email}! Portal unlocked.`);
  };

  const handleLogout = () => {
    setUser(null);
    setScreen('login');
    triggerNotification('info', 'You have been safely signed out. See you next chapter!');
  };

  // If user is logged in, show the Bookstore Member Dashboard
  if (user && user.loggedIn) {
    return (
      <div className="relative min-h-screen overflow-x-hidden">
        <ThreeDBackground />
        
        {/* Floating Notification */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
            >
              <div className={`p-4 rounded-xl shadow-lg border flex items-start space-x-3 ${
                notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
                notification.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
                'bg-blue-50 border-blue-200 text-blue-800'
              }`}>
                {notification.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
                {notification.type === 'error' && <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />}
                {notification.type === 'info' && <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />}
                
                <div className="flex-1 text-sm font-medium leading-normal">
                  {notification.message}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setNotification(null)}
                  className="text-stone-400 hover:text-stone-600 shrink-0 focus:outline-hidden cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10">
          <BookstoreDashboard user={user} onLogout={handleLogout} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-0 sm:p-4 md:p-6 lg:p-8 font-sans text-[#E0D8D0] overflow-hidden">
      <ThreeDBackground />
      
      {/* Absolute floating notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
          >
            <div className={`p-4 rounded-xl shadow-xl border flex items-start space-x-3 bg-[#121212] ${
              notification.type === 'success' ? 'border-emerald-500/30 text-emerald-400' :
              notification.type === 'error' ? 'border-red-500/30 text-red-400' :
              'border-[#C5A059]/30 text-[#C5A059]'
            }`}>
              {notification.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-450 shrink-0 mt-0.5" />}
              {notification.type === 'error' && <AlertCircle className="h-5 w-5 text-red-450 shrink-0 mt-0.5" />}
              {notification.type === 'info' && <Info className="h-5 w-5 text-[#C5A059] shrink-0 mt-0.5" />}
              
              <div className="flex-1 text-xs font-semibold leading-normal font-sans">
                {notification.message}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setNotification(null)}
                className="text-stone-500 hover:text-stone-300 shrink-0 focus:outline-hidden cursor-pointer"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container Card */}
      <ThreeDTiltCard maxTilt={4} scale={1.005} className="w-full max-w-5xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#1F1F1F]">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="w-full bg-[#121212] flex flex-col md:flex-row min-h-[100vh] sm:min-h-[85vh] md:min-h-[75vh]"
        >
        
        {/* Left Hand: Gorgeous Atmospheric Art Panel */}
        <div className="w-full md:w-1/2 relative bg-[#121212] min-h-[300px] md:min-h-auto overflow-hidden flex flex-col justify-between p-8 text-[#E0D8D0] border-r border-[#1F1F1F] select-none">
          {/* Cover image backdrop with premium overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200"
              alt="Cozy library background"
              className="w-full h-full object-cover opacity-20 filter scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#121212]/95 to-[#1c1a16]/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top,_var(--tw-gradient-stops)) from-[#C5A059]/10 via-transparent to-transparent"></div>
          </div>

          {/* Top Logo and Tagline */}
          <div className="relative z-10 flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full bg-[#C5A059] flex items-center justify-center text-[#0A0A0A] font-bold text-sm shadow-sm font-serif">
              V
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-widest uppercase text-white block">Velmora</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold block -mt-1 font-mono">Curated Bookshelf</span>
            </div>
          </div>

          {/* Centerpiece Quote with Editorial Layout */}
          <div className="relative z-10 my-auto pt-16 pb-8 md:pt-0 md:pb-0">
            <div className="flex items-center space-x-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-3 w-3 fill-[#C5A059] text-[#C5A059]" />
              ))}
              <span className="text-[10px] font-bold font-sans text-[#C5A059] ml-1.5 uppercase tracking-[0.15em]">Curated Collection 2026</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl italic leading-tight text-white mb-4">
              “The sanctuary of stories.”
            </h3>
            <p className="text-[#8E8E8E] text-sm font-sans max-w-sm leading-relaxed mb-6">
              “A room without books is like a body without a soul.” — Marcus Tullius Cicero
            </p>

            {/* Micro stats / badge */}
            <div className="inline-flex items-center space-x-3 bg-[#1A1A1A]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#2a2a2a]">
              <div className="flex -space-x-2">
                <img className="h-6 w-6 rounded-full ring-2 ring-[#121212] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="User Avatar" referrerPolicy="no-referrer" />
                <img className="h-6 w-6 rounded-full ring-2 ring-[#121212] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="User Avatar" referrerPolicy="no-referrer" />
                <img className="h-6 w-6 rounded-full ring-2 ring-[#121212] object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="User Avatar" referrerPolicy="no-referrer" />
              </div>
              <span className="text-[10px] font-sans font-medium text-[#8E8E8E]">
                Joined by over 14,000+ bibliophiles worldwide
              </span>
            </div>
          </div>

          {/* Bottom copyright / brand value */}
          <div className="relative z-10 flex items-center justify-between text-[#444444] text-[10px] uppercase tracking-widest pt-4 border-t border-[#1F1F1F]">
            <span>© 2026 Velmora Bookstore</span>
            <span className="flex items-center text-[#C5A059]/80">
              <Heart className="h-3 w-3 fill-current mr-1 animate-pulse" />
              The Art of Reading
            </span>
          </div>
        </div>

        {/* Right Hand: Dynamic Interactions Interface */}
        <div className="w-full md:w-1/2 bg-[#0A0A0A] flex flex-col justify-center p-6 sm:p-10 md:p-12 relative overflow-y-auto">
          
          <div className="w-full max-w-md mx-auto">
            <AnimatePresence mode="wait">
              {screen === 'login' && (
                <motion.div
                  key="login-screen"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* LoginForm handles local email input login */}
                  <LoginForm
                    onSuccess={handleLoginSuccess}
                    onForgotPassword={() => setScreen('recovery')}
                    onGoToSignup={() => setScreen('signup')}
                  />

                  {/* Social Authentication */}
                  <SocialLogin
                    onSuccess={handleSocialSuccess}
                    onError={(msg) => triggerNotification('error', msg)}
                  />
                </motion.div>
              )}

              {screen === 'signup' && (
                <motion.div
                  key="signup-screen"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <SignupForm
                    onSuccess={handleSignupSuccess}
                    onGoToLogin={() => setScreen('login')}
                  />

                  {/* Social Authentication */}
                  <SocialLogin
                    onSuccess={handleSocialSuccess}
                    onError={(msg) => triggerNotification('error', msg)}
                  />
                </motion.div>
              )}

              {screen === 'recovery' && (
                <motion.div
                  key="recovery-screen"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                >
                  <RecoveryFlow
                    onBackToLogin={() => setScreen('login')}
                    onSuccessNotification={(msg) => triggerNotification('success', msg)}
                  />
                </motion.div>
              )}

              {screen === 'otp' && (
                <motion.div
                  key="otp-screen"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                >
                  <OtpVerification
                    pendingUser={pendingUser}
                    onSuccess={handleOtpSuccess}
                    onBackToLogin={() => setScreen('login')}
                    triggerNotification={triggerNotification}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </motion.div>
      </ThreeDTiltCard>
    </div>
  );
}
