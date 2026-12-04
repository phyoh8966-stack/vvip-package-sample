"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import LoveStory from "@/components/LoveStory";
import Venue from "@/components/Venue";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import BlessingMessage from "@/components/BlessingMessage";
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import { Phone, Palette } from "lucide-react";
import ContactUs from "@/components/ContactUs";
import GoldParticles from "@/components/GoldParticles";
import {
  LanguageProvider,
  LanguageToggleButton,
} from "@/components/LanguageContext";

type IntroStage = "envelope" | "names" | "save-the-date" | "main";
type ThemeType = "royal-gold" | "blush-floral" | "emerald-classic";

const THEMES: { id: ThemeType; label: string; color: string }[] = [
  { id: "royal-gold", label: "Royal Gold", color: "#c5a059" },
  { id: "blush-floral", label: "Blush Floral", color: "#b86677" },
  { id: "emerald-classic", label: "Emerald Classic", color: "#496a50" },
];

function WeddingContent() {
  const [introStage, setIntroStage] = useState<IntroStage>("envelope");
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const [showMonogram, setShowMonogram] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeType>("royal-gold");
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const startBackgroundMusic = () => {
    const audio = (document.getElementById("bg-audio") ||
      document.querySelector("audio")) as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < 10) {
        audio.currentTime = 10;
      }
      audio.play().catch((err) => {
        console.log("Audio play error:", err);
      });
    }
  };

  const handleStartEnvelope = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    startBackgroundMusic();

    // 2.5 စက္ကန့် (2500ms) ပြည့်တာနဲ့ S & A ပျောက်သွားမယ်
    setTimeout(() => {
      setShowMonogram(false);
    }, 2500);

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIntroStage("names");
      });
    } else {
      setIntroStage("names");
    }
  };

  useEffect(() => {
    if (introStage === "names") {
      const timer = setTimeout(() => setIntroStage("save-the-date"), 3200);
      return () => clearTimeout(timer);
    }
    if (introStage === "save-the-date") {
      const timer = setTimeout(() => {
        setIntroStage("main");
        setIsOpen(true);
      }, 3400);
      return () => clearTimeout(timer);
    }
  }, [introStage]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    startBackgroundMusic();

    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <main
      data-theme={theme}
      className="min-h-screen bg-[var(--theme-page)] text-[var(--theme-ink)] transition-colors duration-500 selection:bg-amber-100"
    >
      {/* VVIP Floating Gold Particles, Theme Switcher (3 Themes) & Language Toggle */}
      {introStage === "main" && (
        <>
          <GoldParticles />
          <LanguageToggleButton />

          {/* Floating 3-Theme Switcher Pill */}
          <div className="fixed top-4 left-4 z-50 flex items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)]/90 px-3 py-1.5 shadow-md backdrop-blur-md">
            <Palette className="h-3.5 w-3.5 text-[var(--theme-muted)]" />
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                title={item.label}
                aria-label={item.label}
                style={{ backgroundColor: item.color }}
                className={`h-5 w-5 rounded-full transition-transform duration-200 ${
                  theme === item.id
                    ? "scale-115 ring-2 ring-[var(--theme-ink)] ring-offset-2"
                    : "opacity-75 hover:scale-105 hover:opacity-100"
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* MusicPlayer */}
      <div className={introStage === "main" ? "block" : "hidden"}>
        <MusicPlayer />
      </div>

      {/* INTRO OVERLAY */}
      <AnimatePresence mode="wait">
        {introStage === "envelope" && (
          <motion.div
            key="intro-envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0 }}
            onClick={handleStartEnvelope}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#F5EFE2]"
          >
            {/* Full Screen Envelope Opening Video */}
            <video
              ref={videoRef}
              src="/envelope.mp4"
              playsInline
              muted
              preload="auto"
              onEnded={() => setIntroStage("names")}
              onError={() => setIntroStage("names")}
              className="absolute inset-0 z-0 h-full w-full object-cover"
            />

            {/* Video ပေါ် အပေါ် 10% နေရာမှာ S & A (နှိပ်လိုက်တာနဲ့ ဖြည်းဖြည်းတက်ရင်း 2.5s မှာ ပျောက်မယ်) */}
            <AnimatePresence>
              {showMonogram && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={
                    isEnvelopeOpening
                      ? { opacity: [1, 1, 0], y: -16 }
                      : { opacity: 1, y: 0 }
                  }
                  exit={{ opacity: 0 }}
                  transition={
                    isEnvelopeOpening
                      ? { duration: 2.5, times: [0, 0.4, 1], ease: "linear" }
                      : { duration: 0.9, ease: "easeOut" }
                  }
                  className="pointer-events-none absolute inset-x-0 top-[10%] z-10 flex flex-col items-center justify-center text-center"
                >
                  <span className="font-display italic text-5xl font-normal tracking-[0.18em] text-[#FFFDF7] drop-shadow-[0_3px_12px_rgba(43,33,30,0.65)] sm:text-6xl">
                    S{" "}
                    <span className="text-3xl text-[#F5DF9B] sm:text-4xl">
                      &amp;
                    </span>{" "}
                    A
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* မနှိပ်ရသေးခင် အောက်ခြေခလုတ် */}
            {!isEnvelopeOpening && (
              <div className="pointer-events-none absolute inset-x-0 bottom-14 z-10 flex justify-center">
                <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/90 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#5C4D3C] shadow-md backdrop-blur-xs">
                  ဖိတ်စာဖွင့်ရန် နှိပ်ပါ
                </span>
              </div>
            )}
          </motion.div>
        )}

        {introStage === "names" && (
          <motion.div
            key="intro-names"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="fixed inset-0 z-[80] flex flex-col justify-center bg-[#FAF7EE] px-8"
          >
            <div className="mx-auto w-full max-w-md">
              <p className="mb-7 text-[11px] uppercase tracking-[0.28em] text-[#8C7A6B]">
                TO THE WEDDING OF
              </p>
              <h1 className="text-left font-serif text-3xl italic text-[#3B2F2F] sm:text-4xl">
                Shin Thant Ko Ko
              </h1>
              <p className="my-4 text-center font-serif text-xl italic text-[#8C7A6B]">
                &amp;
              </p>
              <h1 className="text-right font-serif text-3xl italic text-[#3B2F2F] sm:text-4xl">
                Aye Myat Noe Min
              </h1>
            </div>
          </motion.div>
        )}

        {introStage === "save-the-date" && (
          <motion.div
            key="intro-save-the-date"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#FAF7EE] px-6 text-center"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.32em] text-[#8C7A6B]">
              SAVE THE DATE
            </p>
            <h2 className="mb-5 text-3xl font-semibold tracking-[0.2em] text-[#2B211E] sm:text-4xl">
              DEC 7, 2026
            </h2>
            <p className="text-xs uppercase tracking-[0.24em] text-[#6E5D4F]">
              CEREMON BALLROOM , MANDALAY
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STAGE 4: MAIN CONTENT */}
      {introStage === "main" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          <Hero onOpenInvitation={handleOpenInvitation} isOpen={isOpen} />

          <AnimatePresence>
            {isOpen && (
              <motion.div
                id="main-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <InvitationCard />
                <LoveStory />
                <Venue />
                <WeddingGift />
                <Gallery />
                <RSVP />
                <BlessingMessage />
                <ContactUs />
                <LoveNote />

                <footer className="border-t border-[var(--theme-border)]/60 bg-[var(--theme-soft)] py-12 text-center">
                  <p className="font-serif text-sm italic tracking-widest text-[var(--theme-muted)]">
                    Design By{" "}
                    <span className="font-semibold not-italic text-[var(--theme-ink)]">
                      Surprise Handmade
                    </span>
                  </p>
                  <div className="mt-2.5">
                    <a
                      href="tel:09970360380"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--theme-muted)] transition-colors duration-200 hover:text-[var(--theme-accent-strong)]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
                      <span>09-970360380</span>
                    </a>
                  </div>
                  <div className="mx-auto mt-4 h-0.5 w-6 rounded-full bg-[var(--theme-accent)] opacity-30" />
                </footer>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </main>
  );
}

export default function WeddingPage() {
  return (
    <LanguageProvider>
      <WeddingContent />
    </LanguageProvider>
  );
}