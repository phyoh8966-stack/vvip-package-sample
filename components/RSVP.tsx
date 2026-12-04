"use client";

import { FormEvent, useState } from "react";
import confetti from "canvas-confetti";
import { Send } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbwTWYW00HkYvJobJ0jitTAen06L47uJHKnwSrrmo3Gbo9m_HHb7v40aAR1evkhckfW-1Q/exec";

export type RSVPEntry = {
  id: string;
  name: string;
  attendance: string;
  guests: string;
  food?: string;
  phone: string;
  wish: string;
  submittedAt: string;
};

export default function RSVP() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasError(false);
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newEntry: RSVPEntry = {
      id: String(Date.now()),
      name: String(formData.get("name") ?? "").trim(),
      attendance: String(formData.get("attendance") ?? ""),
      guests: String(formData.get("guests") ?? "1"),
      phone: String(formData.get("phone") ?? "").trim(),
      wish: String(formData.get("wish") ?? "").trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(newEntry),
      });

      form.reset();
      setSubmitted(true);
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#D4AF37", "#F5EFEB", "#E6B9B2"],
      });
    } catch (submitError) {
      console.error("Unable to save wedding RSVP.", submitError);
      setHasError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="rsvp" className="bg-[var(--theme-soft)] px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p
            className={
              lang === "mm"
                ? "text-xs font-medium tracking-normal text-[var(--theme-accent-strong)]"
                : "section-kicker"
            }
          >
            {lang === "mm"
              ? "လူကြီးမင်းအတွက် နေရာလေး စီစဉ်ထားပါသည်"
              : "A SEAT HAS BEEN RESERVED FOR YOU"}
          </p>
          <h2
            className={`font-display mt-3 font-light ${
              lang === "mm"
                ? "text-3xl leading-[1.65] sm:text-5xl sm:leading-[1.5]"
                : "text-4xl sm:text-5xl"
            }`}
          >
            {lang === "mm" ? (
              <>
                မင်္ဂလာပွဲသို့
                <br />
                ကြွရောက်ချီးမြှင့်ပါမည်လား?
              </>
            ) : (
              "Will You Join Our Celebration?"
            )}
          </h2>
          <p
            className={`mt-4 text-sm text-stone-500 ${
              lang === "mm" ? "leading-8" : "leading-7"
            }`}
          >
            {lang === "mm"
              ? "၂၀၂၆ ခုနှစ်၊ နိုဝင်ဘာလ (၃၀) ရက်နေ့ နောက်ဆုံးထား၍ အကြောင်းပြန်ကြားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။ လူကြီးမင်းတို့ ကြွရောက်ချီးမြှင့်ခြင်းသည် ကျွန်ုပ်တို့အတွက် အထူးဂုဏ်ယူဝမ်းမြောက်စရာ ဖြစ်ပါသည်။"
              : "Kindly respond by November 30, 2026. Your presence and blessings on our special day would be our greatest honor."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5 bg-[var(--theme-surface)] p-6 sm:p-9">
          <label className="block text-xs leading-relaxed text-stone-600">
            {lang === "mm" ? "လူကြီးမင်း၏ အမည်အပြည့်အစုံ *" : "Your Full Name *"}
            <input
              required
              name="name"
              autoComplete="name"
              maxLength={100}
              className="mt-2 w-full border-b border-stone-300 bg-transparent px-0 py-3 text-sm text-stone-800 outline-none transition focus:border-[var(--theme-accent)]"
              placeholder={lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your full name"}
            />
          </label>

          <fieldset>
            <legend className="mb-3 text-xs leading-relaxed text-stone-600">
              {lang === "mm"
                ? "မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်ခြင်း ရှိ/မရှိ? *"
                : "Will you be attending? *"}
            </legend>
            <div className="flex flex-wrap gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs leading-relaxed has-[:checked]:border-[var(--theme-accent)] has-[:checked]:bg-[var(--theme-soft)]">
                <input
                  required
                  type="radio"
                  name="attendance"
                  value="Joyfully accepts"
                  className="accent-[var(--theme-accent)]"
                />{" "}
                {lang === "mm" ? "ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်" : "Joyfully accepts"}
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs leading-relaxed has-[:checked]:border-[var(--theme-accent)] has-[:checked]:bg-[var(--theme-soft)]">
                <input
                  required
                  type="radio"
                  name="attendance"
                  value="Regretfully declines"
                  className="accent-[var(--theme-accent)]"
                />{" "}
                {lang === "mm"
                  ? "မတက်ရောက်နိုင်ပါသဖြင့် ခွင့်လွှတ်ပါရန်"
                  : "Regretfully declines"}
              </label>
            </div>
          </fieldset>

          <label className="block text-xs leading-relaxed text-stone-600">
            {lang === "mm" ? "တက်ရောက်မည့် လူဦးရေ" : "Number of Guests"}
            <select
              name="guests"
              defaultValue="1"
              className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[var(--theme-accent)]"
            >
              {[1, 2, 3, 4, 5, 6].map((number) => (
                <option key={number} value={number}>
                  {lang === "mm"
                    ? `${number} ဦး`
                    : `${number} ${number === 1 ? "Guest" : "Guests"}`}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs leading-relaxed text-stone-600">
            {lang === "mm" ? "ဆက်သွယ်ရန် ဖုန်းနံပါတ်" : "Contact Phone Number"}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              className="mt-2 w-full border-b border-stone-300 bg-transparent px-0 py-3 text-sm outline-none focus:border-[var(--theme-accent)]"
              placeholder={
                lang === "mm"
                  ? "အကြောင်းကြားစရာရှိပါက ဆက်သွယ်နိုင်ရန်"
                  : "Optional phone number for updates"
              }
            />
          </label>

          <label className="block text-xs leading-relaxed text-stone-600">
            {lang === "mm"
              ? "မင်္ဂလာမောင်နှံအတွက် ဆုမွန်ကောင်းစကား"
              : "Wedding Wishes for the Couple"}{" "}
            <span className="text-stone-400">
              {lang === "mm"
                ? "(မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ပေးပို့မည်)"
                : "(Sent directly to the couple)"}
            </span>
            <textarea
              name="wish"
              rows={3}
              maxLength={500}
              className="mt-2 w-full resize-y border-b border-stone-300 bg-transparent px-0 py-3 text-sm leading-relaxed outline-none focus:border-[var(--theme-accent)]"
              placeholder={
                lang === "mm"
                  ? "ကြည်နူးဖွယ် ဆုမွန်ကောင်းစကားလေး ရေးသားပေးပါ..."
                  : "Write your heartfelt wishes for the couple..."
              }
            />
          </label>

          {hasError && (
            <p role="alert" className="text-sm leading-relaxed text-red-700">
              {lang === "mm"
                ? "လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို ပေးပို့၍မရပါ။ အင်တာနက်လိုင်း စစ်ဆေးပြီး ထပ်မံကြိုးစားကြည့်ပါ။"
                : "Unable to send your RSVP. Please check your internet connection and try again."}
            </p>
          )}
          {submitted && (
            <p role="status" className="text-sm leading-relaxed text-[var(--theme-accent-strong)]">
              {lang === "mm"
                ? "ကျေးဇူးတင်ပါသည်! လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်နှင့် ဆုမွန်ကောင်းစကားကို မင်္ဂလာမောင်နှံထံ ပေးပို့ပြီးပါပြီ။"
                : "Thank you! Your RSVP and warm wishes have been sent to the couple."}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-accent-strong)] px-6 py-3 text-xs font-medium tracking-normal text-white transition hover:bg-[var(--theme-accent)] disabled:opacity-50"
          >
            {submitting
              ? lang === "mm"
                ? "ပေးပို့နေပါသည်..."
                : "Sending..."
              : lang === "mm"
                ? "အတည်ပြုပေးပို့မည်"
                : "Confirm RSVP"}{" "}
            <Send size={13} />
          </button>
        </form>
      </div>
    </section>
  );
}