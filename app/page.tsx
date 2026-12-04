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
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import { Phone } from "lucide-react";
import ContactUs from "@/components/ContactUs";
import GoldParticles from "@/components/GoldParticles";
import {
  LanguageProvider,
  LanguageToggleButton,
  useLanguage,
} from "@/components/LanguageContext";

type IntroStage = "envelope" | "names" | "save-the-date" | "main";

function WeddingContent() {
  const { lang } = useLanguage();
  const [introStage, setIntroStage] = useState<IntroStage>("envelope");
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
    }, 1800);
  };

  useEffect(() => {
    if (introStage === "names") {
      const timer = setTimeout(() => setIntroStage("save-the-date"), 3000);
      return () => clearTimeout(timer);
    }
    if (introStage === "save-the-date") {
      const timer = setTimeout(() => {
        setIntroStage("main");
        setIsOpen(true);
      }, 3200);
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
      data-theme="royal-gold"
      className="min-h-screen bg-[var(--theme-page)] text-[var(--theme-ink)] selection:bg-amber-100"
    >
      {/* VVIP Floating Gold Particles & Language Toggle */}
      {introStage === "main" && (
        <>
          <GoldParticles />
          <LanguageToggleButton />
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
            transition={{ duration: 0.7 }}
            onClick={handleStartEnvelope}
            className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#F5EFE2]"
          >
            {/* Envelope Flap & Pocket Design */}
            <div className="relative flex h-64 w-80 items-center justify-center rounded-xl border border-[#DFD2BC] bg-[#FAF6EC] shadow-2xl sm:h-72 sm:w-96">
              {/* Inner Invitation Card Peeking Out */}
              <motion.div
                animate={isEnvelopeOpening ? { y: -65, opacity: 1 } : { y: 0, opacity: 0.9 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="absolute inset-x-5 top-4 bottom-4 flex flex-col items-center justify-center rounded-lg border border-amber-300/60 bg-white p-4 text-center shadow-sm"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#9A8468]">
                  WEDDING INVITATION
                </p>
                <p className="mt-2 font-serif text-lg italic text-[#3B2F2F]">
                  Shin Thant &amp; Aye Myat
                </p>
              </motion.div>

              {/* Left & Right Envelope Side Folds */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl bg-[#EFE6D5]"
                style={{ clipPath: "polygon(0 0, 50% 52%, 0 100%)" }}
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-xl bg-[#EAE0CC]"
                style={{ clipPath: "polygon(100% 0, 50% 52%, 100% 100%)" }}
              />
              {/* Bottom Envelope Fold */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl bg-[#F4ECDC] shadow-inner"
                style={{ clipPath: "polygon(0 100%, 50% 48%, 100% 100%)" }}
              />

              {/* Top Envelope Flap (Opens Upward) */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateX: 180, zIndex: 0 }
                    : { rotateX: 0, zIndex: 20 }
                }
                transition={{ duration: 0.9, ease: "easeInOut" }}
                style={{
                  transformOrigin: "top",
                  clipPath: "polygon(0 0, 100% 0, 50% 56%)",
                }}
                className="pointer-events-none absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#E5D7BE] to-[#EFE5D1] shadow-md"
              />

              {/* Gold Wax Seal Button */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { scale: 0.6, opacity: 0 }
                    : { scale: [1, 1.06, 1], opacity: 1 }
                }
                transition={
                  isEnvelopeOpening
                    ? { duration: 0.4 }
                    : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                }
                className="relative z-30 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E6C77A] bg-gradient-to-br from-[#D4AF37] via-[#C59B27] to-[#9E7816] text-white shadow-lg"
              >
                <span className="font-serif text-sm font-semibold tracking-widest text-[#FFF8E7]">
                  S&amp;A
                </span>
              </motion.div>
            </div>

            {/* Tap Instruction Pill */}
            {!isEnvelopeOpening && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10"
              >
                <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/95 px-6 py-2.5 text-[11px] uppercase tracking-[0.25em] text-[#5C4D3C] shadow-md">
                  {lang === "mm" ? "ဖိတ်စာဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN INVITATION"}
                </span>
              </motion.div>
            )}
          </motion.div>
        )}

        {introStage === "names" && (
          <motion.div
            key="intro-names"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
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
            transition={{ duration: 0.85, ease: "easeOut" }}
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
      {introStage === "envelope" && (
          <motion.div
            key="intro-envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            onClick={handleStartEnvelope}
            style={{ perspective: 1200 }}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#F5EFE2]"
          >
            {/* 4-Flap Opening Envelope */}
            <div className="relative flex h-72 w-80 items-center justify-center rounded-xl border border-[#DFD2BC] bg-[#FAF6EC] shadow-2xl sm:h-80 sm:w-96">
              {/* Inner Invitation Card (Revealed cleanly when all 4 flaps open) */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { scale: 1.03, opacity: 1 }
                    : { scale: 0.96, opacity: 0.95 }
                }
                transition={{ duration: 1.0, ease: "easeOut" }}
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
                transition={{ duration: 0.9, ease: "easeInOut" }}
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
                transition={{ duration: 0.9, ease: "easeInOut" }}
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
                transition={{ duration: 0.95, ease: "easeInOut" }}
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
                transition={{ duration: 0.95, ease: "easeInOut" }}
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
                    ? { duration: 0.35 }
                    : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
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