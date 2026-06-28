import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Apple, Facebook, Loader2 } from 'lucide-react';

interface SocialLoginProps {
  onSuccess: (email: string, name: string, platform: 'google' | 'apple' | 'github' | 'facebook') => void;
  onError: (message: string) => void;
}

export default function SocialLogin({ onSuccess, onError }: SocialLoginProps) {
  const [loadingPlatform, setLoadingPlatform] = useState<'google' | 'apple' | 'github' | 'facebook' | null>(null);

  const handleSocialClick = (platform: 'google' | 'apple' | 'github' | 'facebook') => {
    if (loadingPlatform) return;
    setLoadingPlatform(platform);

    // Simulate an elegant OAuth popup connection experience
    setTimeout(() => {
      try {
        let email = '';
        let name = '';

        if (platform === 'google') {
          email = 'google.reader@velmora.com';
          name = 'Alex Thorne';
        } else if (platform === 'apple') {
          email = 'apple.bibliophile@velmora.com';
          name = 'Clara Vance';
        } else if (platform === 'github') {
          email = 'github.coder@velmora.com';
          name = 'Devon Woods';
        } else {
          email = 'facebook.reader@velmora.com';
          name = 'Julian Reed';
        }

        onSuccess(email, name, platform);
      } catch (err) {
        onError('Authentication failed. Please try again.');
      } finally {
        setLoadingPlatform(null);
      }
    }, 1800);
  };

  return (
    <div className="w-full">
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-[#2A2A2A]"></div>
        <span className="flex-shrink mx-4 text-[9px] font-bold tracking-[0.2em] text-[#8E8E8E] uppercase font-sans">
          or continue with
        </span>
        <div className="flex-grow border-t border-[#2A2A2A]"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-5">
        {/* Google Button */}
        <button
          onClick={() => handleSocialClick('google')}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse google font-sans"
          title="Sign in with Google"
        >
          {loadingPlatform === 'google' ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.511 0-6.358-2.847-6.358-6.358s2.847-6.358 6.358-6.358c1.63 0 3.111.61 4.234 1.62l3.052-3.052C19.27 2.411 15.972 1 12.24 1 5.756 1 .5 6.256.5 12.74s5.256 11.74 11.74 11.74c6.772 0 11.74-4.755 11.74-11.74 0-.79-.085-1.543-.243-2.256H12.24z" />
              </svg>
              <span>Google</span>
            </div>
          )}
        </button>

        {/* Apple Button */}
        <button
          onClick={() => handleSocialClick('apple')}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse apple font-sans"
          title="Sign in with Apple"
        >
          {loadingPlatform === 'apple' ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <Apple className="h-4 w-4" />
              <span>Apple</span>
            </div>
          )}
        </button>

        {/* GitHub Button */}
        <button
          onClick={() => handleSocialClick('github')}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse github font-sans"
          title="Sign in with GitHub"
        >
          {loadingPlatform === 'github' ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </div>
          )}
        </button>

        {/* Facebook Button */}
        <button
          onClick={() => handleSocialClick('facebook')}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse facebook font-sans"
          title="Sign in with Facebook"
        >
          {loadingPlatform === 'facebook' ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <Facebook className="h-4 w-4 fill-white" />
              <span>Facebook</span>
            </div>
          )}
        </button>
      </div>

      <AnimatePresence>
        {loadingPlatform && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="mt-4 text-center"
          >
            <span className="text-xs font-medium text-[#C5A059] animate-pulse font-sans">
              Connecting to secure {loadingPlatform.charAt(0).toUpperCase() + loadingPlatform.slice(1)} portal...
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
