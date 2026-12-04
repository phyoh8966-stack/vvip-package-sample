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
import { Phone, Heart } from "lucide-react";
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

  const useVideoEnvelope = false;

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

    if (useVideoEnvelope) {
      const vid = document.getElementById("envelope-video") as HTMLVideoElement | null;
      if (vid) {
        vid.play().catch(() => setIntroStage("names"));
      }
    } else {
      setTimeout(() => {
        setIntroStage("names");
      }, 1500);
    }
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
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#FAF7EE]"
          >
           {useVideoEnvelope ? (
              <>
                <video
                  id="envelope-video"
                  src="/envelope.mp4"
                  poster="/envelope-poster.jpg"
                  playsInline
                  webkit-playsinline="true"
                  x5-playsinline="true"
                  x5-video-player-type="h5"
                  controls={false}
                  disablePictureInPicture
                  muted
                  preload="auto"
                  onEnded={() => setIntroStage("names")}
                  onError={() => setIntroStage("names")}
                  className="pointer-events-none h-full w-full object-cover"
                />
                {!isEnvelopeOpening && (
                  <div className="absolute bottom-16 z-10 flex flex-col items-center gap-2">
                    <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/90 px-6 py-2.5 text-[11px] uppercase tracking-[0.25em] text-[#5C4D3C] shadow-md backdrop-blur-sm">
                      {lang === "mm" ? "ဖိတ်စာဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN INVITATION"}
                    </span>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-[#FAF7EE]" />
                {!isEnvelopeOpening && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10 flex flex-col items-center gap-3 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C5B49E] bg-[#FAF7EE]/90 shadow-md">
                      <Heart className="h-5 w-5 text-[#8C7A6B]" />
                    </div>
                    <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/90 px-5 py-2 text-[11px] uppercase tracking-[0.25em] text-[#5C4D3C] shadow-sm">
                      {lang === "mm" ? "ဖိတ်စာဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN INVITATION"}
                    </span>
                  </motion.div>
                )}
              </>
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
                <LoveNote />
                <ContactUs />

                <footer className="border-t border-stone-200/60 bg-[var(--theme-soft)] py-12 text-center">
                  <p className="font-serif text-sm italic tracking-widest text-stone-500">
                    Design By{" "}
                    <span className="font-semibold not-italic text-stone-800">
                      Surprise Handmade
                    </span>
                  </p>
                  <div className="mt-2.5">
                    <a
                      href="tel:09970360380"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors duration-200 hover:text-amber-800"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber-700/80" />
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