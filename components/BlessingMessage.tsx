"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface WishItem {
  id: string;
  name: string;
  relation: string;
  message: string;
  time: string;
}

const DEFAULT_WISHES: WishItem[] = [
  {
    id: "1",
    name: "U Kyaw Swar & Daw Khin Mar",
    relation: "Family",
    message:
      "မင်္ဂလာမောင်နှံ နှစ်ဦးသား ယနေ့မှစ၍ နောင်နှစ်ပေါင်းများစွာတိုင် အိုအောင်မင်းအောင် ပေါင်းဖက်နိုင်ကြပါစေကြောင်း ဆုမွန်ကောင်းတောင်းအပ်ပါသည်။",
    time: "Just now",
  },
  {
    id: "2",
    name: "Htet Aung & Friends",
    relation: "Groom's Friends",
    message:
      "Wishing you both a lifetime filled with love, laughter, and endless happiness together. Congratulations!",
    time: "2 hours ago",
  },
  {
    id: "3",
    name: "Su Myat Noe",
    relation: "Bride's Bestie",
    message:
      "အမြဲတမ်း ပျော်ရွှင်ချမ်းမြေ့ပြီး ချစ်ခင်ကြင်နာစွာနဲ့ သာယာလှပတဲ့ မိသားစုဘဝလေး တည်ဆောက်နိုင်ပါစေ။",
    time: "5 hours ago",
  },
];

export default function BlessingMessage() {
  const { lang } = useLanguage();
  const [wishes, setWishes] = useState<WishItem[]>(DEFAULT_WISHES);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // LocalStorage ထဲမှာ ဧည့်သည်ရေးထားတဲ့ ဆုတောင်းစကားတွေကို သိမ်းထားမယ်
  useEffect(() => {
    const saved = localStorage.getItem("vvip_blessing_wishes");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: WishItem = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation.trim() || (lang === "mm" ? "မိတ်ဆွေ" : "Guest"),
      message: message.trim(),
      time: lang === "mm" ? "ယခုလေးတင်" : "Just now",
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("vvip_blessing_wishes", JSON.stringify(updated));

    setName("");
    setRelation("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="relative py-20 px-5 sm:px-8">
      <div className="mx-auto max-w-2xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-stone-300/70 bg-white/70 px-4 py-1 text-[10px] uppercase tracking-[0.28em] text-stone-600">
            <Sparkles className="h-3 w-3 text-[var(--theme-accent)]" />
            <span>BLESSING MESSAGES</span>
          </div>
          <h2 className="font-serif text-3xl italic text-[var(--theme-ink)] sm:text-4xl">
            {lang === "mm" ? "မင်္ဂလာဆုတောင်းစကားများ" : "Warm Wishes & Blessings"}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-stone-500 sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေးများ ရေးသားပေးပို့နိုင်ပါသည်"
              : "Leave a heartfelt note or blessing for the newlyweds"}
          </p>
        </div>

        {/* Wish Input Form */}
        <form
          onSubmit={handleSubmit}
          className="mb-10 rounded-2xl border border-stone-200/80 bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-stone-500">
                {lang === "mm" ? "အမည် *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "mm" ? "ဥပမာ - မောင်မောင်" : "Enter your name"}
                className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-[var(--theme-accent)] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-stone-500">
                {lang === "mm" ? "တော်စပ်ပုံ / အဖွဲ့" : "Relationship (Optional)"}
              </label>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder={lang === "mm" ? "ဥပမာ - သတို့သားသူငယ်ချင်း" : "e.g. Family, Friend"}
                className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-[var(--theme-accent)] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-stone-500">
              {lang === "mm" ? "ဆုတောင်းစကား *" : "Blessing Message *"}
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                lang === "mm"
                  ? "မင်္ဂလာမောင်နှံအတွက် ဆုတောင်းစကား ရေးသားပါ..."
                  : "Write your wishes for Shin Thant & Aye Myat..."
              }
              className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[var(--theme-accent)] focus:bg-white"
            />
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <Heart className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                {lang === "mm" ? "ဆုတောင်းစကား ပေးပို့ပြီးပါပြီ" : "Thank you for your blessing!"}
              </span>
            ) : (
              <span className="text-[11px] text-stone-400">
                {wishes.length} {lang === "mm" ? "ခု ရေးသားထားပါသည်" : "blessings shared"}
              </span>
            )}

            <button
              type="submit"
              style={{ backgroundColor: "var(--theme-accent)" }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white shadow-sm transition hover:opacity-90 active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{lang === "mm" ? "ဆုတောင်းပို့မည်" : "Send Wish"}</span>
            </button>
          </div>
        </form>

        {/* Wishes Feed */}
        <div className="max-h-[420px] space-y-3.5 overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {wishes.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-stone-200/70 bg-white/80 p-5 shadow-xs backdrop-blur-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-base font-semibold text-stone-800">
                      {item.name}
                    </span>
                    <span className="rounded-full bg-[var(--theme-soft)] px-2.5 py-0.5 text-[10px] font-medium text-stone-600">
                      {item.relation}
                    </span>
                  </div>
                  <span className="text-[10px] text-stone-400">{item.time}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {item.message}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}