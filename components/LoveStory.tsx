"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const milestones = [
  {
    dateMm: "၂၀၂၁ ခုနှစ် • ပထမဆုံး ဆုံတွေ့ခြင်း",
    dateEn: "2021 • FIRST MEETING",
    titleMm: "အမှတ်မထင် စတင်ခဲ့သော တွေ့ဆုံမှု",
    titleEn: "Where Our Story Began",
    descMm:
      "မိတ်ဆွေများ၏ ဆုံစည်းပွဲလေးတစ်ခုမှာ အမှတ်မထင် စတင်တွေ့ဆုံခဲ့ကြပြီး ရိုးရှင်းနွေးထွေးတဲ့ စကားဝိုင်းလေးတွေကနေ နှစ်ဦးသား ရင်းနှီးခင်မင်မှု စတင်ခဲ့ပါသည်။",
    descEn:
      "We met unexpectedly at a gathering of mutual friends, where simple, warm conversations sparked the beginning of a lifelong connection.",
    image: "/gallery-1.jpg",
  },
  {
    dateMm: "၂၀၂၂ ခုနှစ် • ချစ်သူဘဝ အစ",
    dateEn: "2022 • FELL IN LOVE",
    titleMm: "နှလုံးသားချင်း နီးစပ်ခဲ့သည့် နေ့ရက်",
    titleEn: "Two Hearts Became One",
    descMm:
      "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှု၊ ဂရုစိုက်မှုတွေနဲ့အတူ ဘဝခရီးလမ်းကို လက်တွဲလျှောက်လှမ်းဖို့ ဆုံးဖြတ်ခဲ့ကြတဲ့ အမှတ်တရ နေ့ရက်လေး ဖြစ်ပါသည်။",
    descEn:
      "Through mutual understanding and genuine care, we decided to walk side by side through every chapter of life.",
    image: "/gallery-2.jpg",
  },
  {
    dateMm: "၂၀၂၅ ခုနှစ် • စေ့စပ်မင်္ဂလာ",
    dateEn: "2025 • THE ENGAGEMENT",
    titleMm: "ထာဝရအတွက် ပေးအပ်ခဲ့သော ကတိသစ္စာ",
    titleEn: "A Promise for Forever",
    descMm:
      "နှစ်ဖက်မိဘဆွေမျိုးများ၏ ရှေ့မှောက်မှာ တစ်သက်တာ လက်တွဲဖော်အဖြစ် ရှေ့ဆက်ကြဖို့ ခိုင်မာသော ကတိသစ္စာ ပြုခဲ့ကြပါသည်။",
    descEn:
      "In the presence of our beloved parents and families, we exchanged heartfelt promises to stand by each other forever.",
    image: "/gallery-3.jpg",
  },
  {
    dateMm: "ဒီဇင်ဘာ ၇၊ ၂၀၂၆ • မင်္ဂလာအခမ်းအနား",
    dateEn: "DEC 7, 2026 • THE WEDDING DAY",
    titleMm: "ဘဝသစ်တစ်ခု၏ အစ",
    titleEn: "Beginning of Our Forever",
    descMm:
      "ချစ်ခင်ရပါသော မိဘဆွေမျိုး မိတ်သင်္ဂဟများ၏ ကောင်းချီးမင်္ဂလာများနှင့်အတူ ကြည်နူးပျော်ရွှင်ဖွယ် မိသားစုဘဝသစ်လေးကို စတင်တည်ဆောက်တော့မှာ ဖြစ်ပါသည်။",
    descEn:
      "Surrounded by the blessings of family and friends, we joyfully begin our new chapter together as husband and wife.",
    image: "/gallery-4.jpg",
  },
];

export default function LoveStory() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-story"
      className="relative overflow-hidden bg-[var(--theme-page)] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="section-kicker inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
            <span>OUR JOURNEY OF LOVE</span>
          </p>
          <h2 className="font-display mt-3 text-4xl font-light text-[var(--theme-ink)] sm:text-5xl">
            Our Love Story
          </h2>
          <p className="mt-2 text-xs tracking-wide text-stone-500 sm:text-sm">
            {lang === "mm"
              ? "မောင်နှံတို့၏ ချစ်ခရီးလမ်း မှတ်တိုင်များ"
              : "Cherished milestones on our path to forever"}
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-[1px] w-10 bg-[var(--theme-accent)]/50" />
            <Heart className="h-3 w-3 fill-[var(--theme-accent)] text-[var(--theme-accent)]" />
            <span className="h-[1px] w-10 bg-[var(--theme-accent)]/50" />
          </div>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-[1.5px] bg-gradient-to-b from-transparent via-[var(--theme-accent)]/50 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.titleEn}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                  className={`relative flex flex-col pl-14 md:flex-row md:items-center md:pl-0 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-5 top-6 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--theme-accent)] bg-[var(--theme-surface)] shadow-sm md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    <Heart className="h-3 w-3 fill-[var(--theme-accent)] text-[var(--theme-accent)]" />
                  </div>

                  <div className="w-full md:w-1/2 md:px-8">
                    <div className="group overflow-hidden rounded-3xl border border-[var(--theme-accent)]/35 bg-[var(--theme-surface)] p-2 shadow-sm transition hover:border-[var(--theme-accent)] hover:shadow-md">
                      <div className="relative h-52 overflow-hidden rounded-2xl sm:h-60">
                        <img
                          src={item.image}
                          alt={lang === "mm" ? item.titleMm : item.titleEn}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 w-full md:mt-0 md:w-1/2 md:px-8">
                    <div
                      className={`rounded-3xl border border-[var(--theme-accent)]/30 bg-[var(--theme-surface)]/80 p-6 shadow-sm backdrop-blur-sm ${
                        isEven ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      <span className="inline-block rounded-full bg-[var(--theme-soft)] px-3.5 py-1 text-[11px] font-medium text-[var(--theme-accent-strong)]">
                        {lang === "mm" ? item.dateMm : item.dateEn}
                      </span>
                      <h3 className="mt-3 text-lg font-bold text-stone-900 sm:text-xl">
                        {lang === "mm" ? item.titleMm : item.titleEn}
                      </h3>
                      <p className="mt-2.5 text-xs leading-7 text-stone-600 sm:text-sm sm:leading-7">
                        {lang === "mm" ? item.descMm : item.descEn}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}