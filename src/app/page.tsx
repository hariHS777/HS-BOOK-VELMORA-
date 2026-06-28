"use client";

import React, { useState } from "react";
import ThreeWaveBackground from "@/components/ThreeWaveBackground";
import LoadingAndCanvas from "@/components/LoadingAndCanvas";
import HeroSection from "@/components/HeroSection";
import FeaturedBooks from "@/components/FeaturedBooks";
import GenresPortal from "@/components/GenresPortal";
import AiLibrarian from "@/components/AiLibrarian";
import MembershipAndCommunity from "@/components/MembershipAndCommunity";
import ReadingRoom from "@/components/ReadingRoom";
import Footer from "@/components/Footer";
import StoreAndCheckoutModal from "@/components/StoreAndCheckoutModal";
import LogoIntroPage from "@/components/LogoIntroPage";
import LogoLoginPage from "@/components/LogoLoginPage";
import SettingsPanel from "@/components/SettingsPanel";
import { Book } from "@/data/books";

export default function Home() {
  const [appStep, setAppStep] = useState<"intro" | "login" | "main_site">("intro");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState<{ title: string; price: string; subtitle?: string } | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleExploreClick = () => {
    const el = document.getElementById("collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleLibrarianClick = () => {
    const el = document.getElementById("librarian");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenCheckout = (item: { title: string; price: string; subtitle?: string }) => {
    setCheckoutItem(item);
    setIsStoreOpen(true);
  };

  if (appStep === "intro") {
    return <LogoIntroPage onEnterSite={() => setAppStep("login")} />;
  }

  if (appStep === "login") {
    return <LogoLoginPage onLoginComplete={() => setAppStep("main_site")} />;
  }

  return (
    <div className="relative min-h-screen text-[#F5F8FF]">
      {/* 3D WebGL Infinity Wave Canvas Background */}
      <ThreeWaveBackground />

      {/* GPU Accelerated 3D Scroll Image Sequence Canvas background and Preloader */}
      <LoadingAndCanvas />

      {/* Main scrolling content layer */}
      <div className="relative z-10">
        <HeroSection 
          onExploreClick={handleExploreClick} 
          onLibrarianClick={handleLibrarianClick}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onUnlockStore={() => {
            setCheckoutItem(null);
            setIsStoreOpen(true);
          }}
        />

        <FeaturedBooks 
          onSelectBook={setSelectedBook}
          onTraceThread={setSelectedBook}
        />

        <GenresPortal onSelectBook={setSelectedBook} />

        <AiLibrarian />

        <MembershipAndCommunity 
          onSelectTier={(tier) => handleOpenCheckout({ title: tier.name, price: tier.price, subtitle: "MERIDIAN STATION" })}
        />

        <Footer />
      </div>

      {/* Premium Cinematic Reading HUD */}
      {selectedBook && (
        <ReadingRoom 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
        />
      )}

      {/* Universal Luxury Store & Checkout Gateway Modal */}
      <StoreAndCheckoutModal
        isOpen={isStoreOpen}
        onClose={() => {
          setIsStoreOpen(false);
          setCheckoutItem(null);
        }}
        initialCheckoutItem={checkoutItem}
      />

      {/* Settings Sanctuary sliding drawer */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSignOut={() => {
          setIsSettingsOpen(false);
          setAppStep("login");
        }}
      />
    </div>
  );
}
