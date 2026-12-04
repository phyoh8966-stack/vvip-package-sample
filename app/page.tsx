"use client";

import { useState, useEffect } from "react";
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
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeType>("royal-gold");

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

    setTimeout(() => {
      setIntroStage("names");
    }, 6500);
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
            transition={{ duration: 1.1 }}
            onClick={handleStartEnvelope}
            style={{ perspective: 1200 }}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#F5EFE2]"
          >
            {/* 4-Flap 4.0s-4.5s Slow Opening Envelope */}
            <div className="relative flex h-72 w-80 items-center justify-center rounded-xl border border-[#DFD2BC] bg-[#FAF6EC] shadow-2xl sm:h-80 sm:w-96">
              {/* Inner Invitation Card */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { scale: 1.03, opacity: 1 }
                    : { scale: 0.96, opacity: 0.95 }
                }
                transition={{ duration: 4.2, ease: "easeOut" }}
                className="absolute inset-4 flex flex-col items-center justify-center rounded-lg border border-amber-300/70 bg-white p-5 text-center shadow-sm"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#9A8468]">
                  WEDDING INVITATION
                </p>
                <p className="mt-3 font-serif text-xl italic text-[#3B2F2F]">
                  Shin Thant &amp; Aye Myat
                </p>
                <div className="my-3 h-px w-10 bg-amber-300/70" />
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#7A6855]">
                  DEC 7, 2026
                </p>
              </motion.div>

              {/* Left Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateY: -175, opacity: 0 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{ duration: 4.0, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "left",
                  clipPath: "polygon(0 0, 52% 50%, 0 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-10 rounded-l-xl bg-[#EFE6D5] shadow-sm"
              />

              {/* Right Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateY: 175, opacity: 0 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{ duration: 4.0, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "right",
                  clipPath: "polygon(100% 0, 48% 50%, 100% 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-10 rounded-r-xl bg-[#EAE0CC] shadow-sm"
              />

              {/* Bottom Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateX: -175, opacity: 0 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 4.3, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "bottom",
                  clipPath: "polygon(0 100%, 50% 48%, 100% 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-20 rounded-b-xl bg-[#F4ECDC] shadow-inner"
              />

              {/* Top Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateX: 175, opacity: 0 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 4.5, delay: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "top",
                  clipPath: "polygon(0 0, 100% 0, 50% 54%)",
                }}
                className="pointer-events-none absolute inset-0 z-20 rounded-t-xl bg-gradient-to-b from-[#E5D7BE] to-[#EFE5D1] shadow-md"
              />

              {/* Gold Wax Seal Button */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { scale: 0.5, opacity: 0 }
                    : { scale: [1, 1.06, 1], opacity: 1 }
                }
                transition={
                  isEnvelopeOpening
                    ? { duration: 1.5, ease: "easeOut" }
                    : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
                }
                className="relative z-30 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E6C77A] bg-gradient-to-br from-[#D4AF37] via-[#C59B27] to-[#9E7816] text-white shadow-lg"
              >
                <span className="font-serif text-sm font-semibold tracking-widest text-[#FFF8E7]">
                  S&amp;A
                </span>
              </motion.div>
            </div>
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
                <LoveNote />
                <ContactUs />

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