"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94.1.08.2.12.31.12.95 0 2.06-.59 2.5-1.45z" />
  </svg>
);

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 fill-white" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

interface SocialLoginProps {
  onSuccess: (email: string, name: string, platform: "google" | "apple" | "github" | "facebook") => void;
  onError: (message: string) => void;
}

export default function SocialLogin({ onSuccess, onError }: SocialLoginProps) {
  const [loadingPlatform, setLoadingPlatform] = useState<"google" | "apple" | "github" | "facebook" | null>(null);

  const handleSocialClick = (platform: "google" | "apple" | "github" | "facebook") => {
    if (loadingPlatform) return;
    setLoadingPlatform(platform);

    setTimeout(() => {
      try {
        let email = "";
        let name = "";

        if (platform === "google") {
          email = "google.reader@velmora.com";
          name = "Alex Thorne";
        } else if (platform === "apple") {
          email = "apple.bibliophile@velmora.com";
          name = "Clara Vance";
        } else if (platform === "github") {
          email = "github.coder@velmora.com";
          name = "Devon Woods";
        } else {
          email = "facebook.reader@velmora.com";
          name = "Julian Reed";
        }

        onSuccess(email, name, platform);
      } catch (err) {
        onError("Authentication failed. Please try again.");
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
          onClick={() => handleSocialClick("google")}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse google font-sans"
          title="Sign in with Google"
        >
          {loadingPlatform === "google" ? (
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
          onClick={() => handleSocialClick("apple")}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse apple font-sans"
          title="Sign in with Apple"
        >
          {loadingPlatform === "apple" ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <AppleIcon />
              <span>Apple</span>
            </div>
          )}
        </button>

        {/* GitHub Button */}
        <button
          onClick={() => handleSocialClick("github")}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse github font-sans"
          title="Sign in with GitHub"
        >
          {loadingPlatform === "github" ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <GithubIcon />
              <span>GitHub</span>
            </div>
          )}
        </button>

        {/* Facebook Button */}
        <button
          onClick={() => handleSocialClick("facebook")}
          disabled={loadingPlatform !== null}
          className="social-btn-uiverse facebook font-sans"
          title="Sign in with Facebook"
        >
          {loadingPlatform === "facebook" ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <div className="flex items-center space-x-2.5">
              <FacebookIcon />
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
