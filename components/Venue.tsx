"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Venue() {
  const { lang } = useLanguage();

  return (
    <section className="bg-[var(--theme-page)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700/80">
              Wedding Ceremony &amp; Location
            </span>
            <h2 className="mt-2 text-2xl font-bold leading-snug tracking-wide text-stone-800 sm:text-3xl">
              {lang === "mm" ? (
                <>
                  မင်္ဂလာအခမ်းအနားနှင့်
                  <br />
                  တည်နေရာ
                </>
              ) : (
                <>
                  Ceremony &amp;
                  <br />
                  Location
                </>
              )}
            </h2>
            <div className="mx-auto my-5 h-0.5 w-12 rounded-full bg-amber-600/30" />
          </div>

          <div className="mt-8 space-y-4">
            {/* နေ့ရက်နှင့် အချိန် / Date & Time */}
            <div className="rounded-2xl bg-[#FBF9F5] p-5 text-stone-800 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 rounded-lg bg-amber-100/70 p-2 text-amber-800">
                  <Calendar className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-stone-900 sm:text-lg">
                    {lang === "mm" ? "နေ့ရက်နှင့် အချိန်" : "Date & Time"}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-stone-700 sm:text-base">
                    {lang === "mm"
                      ? "၂၀၂၆ ခုနှစ်၊ ဒီဇင်ဘာလ ၇ ရက် (တနင်္လာနေ့)"
                      : "December 7, 2026 (Monday)"}
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-stone-200/60 pt-3.5">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-stone-700 sm:text-sm">
                      <Clock className="h-4 w-4 shrink-0 text-amber-700" />
                      <span>
                        {lang === "mm"
                          ? "အချိန် - နံနက် (၀၉:၀၀) နာရီ မှ နေ့လယ် (၁၂:၀၀) နာရီ အထိ"
                          : "Time: 9:00 AM – 12:00 PM"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ကျင်းပမည့် နေရာ / Venue */}
            <div className="rounded-2xl bg-[#FBF9F5] p-5 text-stone-800 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 rounded-lg bg-amber-100/70 p-2 text-amber-800">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-stone-900 sm:text-lg">
                    {lang === "mm" ? "ကျင်းပမည့် နေရာ" : "Venue"}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-stone-800 sm:text-base">
                    Ceremon Ballroom
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600 sm:text-sm">
                    {lang === "mm"
                      ? "ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။"
                      : "Chanayethazan Township, Mandalay."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}