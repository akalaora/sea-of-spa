/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Menu, ArrowLeft, X } from "lucide-react";
import LoadingScreen from "./components/LoadingScreen";

const WIZARD_STEPS = [
  {
    id: "audience",
    title: "קהל יעד",
    subtitle: "למי מיועד המוצר?",
    options: ["נשים 25–45", "נשים 45+", "גברים", "מותג יוקרה", "מותג נגיש לכולם", "טבעי & אורגני"],
  },
  {
    id: "ingredients",
    title: "רכיבים",
    subtitle: "אילו רכיבים מעניינים אותך?",
    options: ["מינרלים ים המלח", "חומצה היאלורונית", "פפטידים", "ויטמין C", "שמן ארגן", "CBD & בוטני"],
  },
  {
    id: "products",
    title: "סוגי מוצרים",
    subtitle: "איזה סוג מוצרים תרצה לפתח?",
    options: ["טיפוח פנים", "טיפוח שיער", "טיפוח גוף", "ספא & אמבט", "ניחוחות", "שמשות & הגנה"],
  },
  {
    id: "packaging",
    title: "אריזות",
    subtitle: "מה סגנון האריזה המועדף?",
    options: ["זכוכית יוקרתית", "פלסטיק ממוחזר", "מתכת מינימליסטית", "נייר & אקו", "אריזת מתנה", "פאוץ' גמיש"],
  },
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [wizardDone, setWizardDone] = useState(false);

  function toggleOption(stepId: string, option: string) {
    setSelections((prev) => {
      const current = prev[stepId] ?? [];
      return {
        ...prev,
        [stepId]: current.includes(option)
          ? current.filter((o) => o !== option)
          : [...current, option],
      };
    });
  }

  function openWizard() {
    setStep(0);
    setSelections({});
    setWizardDone(false);
    setWizardOpen(true);
  }

  const currentStep = WIZARD_STEPS[step];
  const currentSelections = selections[currentStep?.id] ?? [];

  return (
    <div className="min-h-screen selection:bg-white selection:text-black flex flex-col relative overflow-hidden bg-bg" dir="rtl">
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div
        className="flex-1 flex flex-col"
        style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.5s ease-out" }}
      >
        {/* ─── Ripple Background ─── */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <svg
            className="absolute bottom-0 left-0 translate-x-[-30%] translate-y-[30%]"
            width="1600"
            height="1600"
            viewBox="0 0 1600 1600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {[120, 240, 360, 480, 600, 720, 840, 960, 1080, 1200, 1320, 1440, 1560, 1680].map((r) => (
              <circle
                key={r}
                cx="800"
                cy="800"
                r={r}
                stroke="white"
                strokeWidth="0.6"
                strokeOpacity={0.045 - r * 0.000018}
              />
            ))}
          </svg>
        </div>

        {/* ─── Background Image ─── */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <img src="/header.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        {/* ══════════════════════════════════════
            SECTION 1 — HERO
        ══════════════════════════════════════ */}
        <section className="h-screen flex flex-col relative overflow-hidden">
          {/* Nav */}
          <nav className="p-6 md:p-8 flex justify-between items-center z-20 relative border-b border-white/10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-base md:text-lg font-display font-bold tracking-widest uppercase"
            >
              SEA OF SPA<span className="text-white/30">_</span>
            </motion.div>
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
            >
              <span className="text-xs font-display font-bold tracking-widest uppercase">תפריט</span>
              <Menu size={16} />
            </motion.button>
          </nav>

          {/* Hero Content */}
          <main className="flex-1 flex flex-col justify-end px-6 sm:px-12 md:px-16 lg:px-24 pb-16 md:pb-24 relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[#E67E22] text-xs font-display font-bold tracking-[0.3em] uppercase mb-6"
            >
              [ ייצור קוסמטיקה מתקדם ]
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-[16vw] sm:text-[13vw] md:text-[9vw] font-display font-bold leading-[0.85] tracking-tighter mb-10"
            >
              SEA OF SPA
            </motion.h1>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-white/60 text-sm md:text-base leading-relaxed max-w-md font-light"
              >
                משלב הרעיון ועד למוצר המוגמר על המדף. פורמולות מתקדמות מבוססות מינרלים מים המלח ותקינה בינלאומית GMP.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex gap-4"
              >
                <button className="px-6 py-3 bg-white text-black text-xs font-display font-bold tracking-widest uppercase hover:bg-white/90 transition-colors">
                  צור קשר
                </button>
                <button className="px-6 py-3 border border-white/30 text-xs font-display font-bold tracking-widest uppercase hover:bg-white/10 transition-colors">
                  המוצרים שלנו
                </button>
              </motion.div>
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-8 max-w-lg"
            >
              {[
                { num: "500+", label: "מוצרים פותחו" },
                { num: "30+", label: "שנות ניסיון" },
                { num: "40+", label: "מדינות ייצוא" },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="text-xl md:text-2xl font-bold">{num}</div>
                  <div className="text-white/40 text-xs mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </main>
        </section>

        {/* ══════════════════════════════════════
            SECTION 2 — WHO WE ARE
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 px-6 sm:px-12 md:px-24 py-32 md:py-40">
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-10"
            >
              [ מי אנחנו ]
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.5] tracking-tight mb-16 text-center"
            >
              המפעל מאחורי מותגי הקוסמטיקה המצליחים בעולם. מלווים אותך משלב הרעיון ועד למוצר המוגמר על המדף.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center text-black/30 text-[10px] tracking-[0.4em] font-display font-bold uppercase"
            >
              ברוכים הבאים למסע שלנו
            </motion.p>
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 3 — SERVICES
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 border-t border-black/5 px-6 sm:px-12 md:px-24 py-24 md:py-32" dir="rtl">
          <div className="max-w-6xl mx-auto">

            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/8 pb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-3">[ שירותים ]</p>
                <h2 className="text-3xl md:text-5xl font-bold leading-[1.2] tracking-tight">פתרונות</h2>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-black/8">
              {[
                {
                  number: "01",
                  title: "מעבדות מחקר ופיתוח",
                  subtitle: "R&D",
                  body: "פיתוח פורמולות בהתאמה אישית, שילוב רכיבים פעילים, פפטידים ומינרלים מים המלח ליצירת יתרון תחרותי.",
                },
                {
                  number: "02",
                  title: "עיצוב, מיתוג ואריזה",
                  subtitle: "Branding & Packaging",
                  body: "מבחר רחב של אריזות יוקרתיות. עיצוב מלא שיבליט את המוצר על המדף.",
                },
                {
                  number: "03",
                  title: "תקינה ורגולציה גלובלית",
                  subtitle: "Compliance",
                  body: "ייצור בתקן ISO ו-GMP כולל אישורים למשרד הבריאות וייצוא בינלאומי.",
                },
              ].map(({ number, title, subtitle, body }, i) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="p-8 md:p-10 border-b md:border-b-0 md:border-l border-black/8 group hover:bg-[#f9f9f7] transition-colors flex flex-col gap-6"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-4xl font-bold text-black/[0.06] leading-none select-none">{number}</span>
                    <span className="text-[10px] font-display font-bold tracking-[0.2em] uppercase text-[#E67E22]">{subtitle}</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-4 leading-snug">{title}</h3>
                    <p className="text-black/50 text-sm leading-relaxed">{body}</p>
                  </div>
                  <div className="mt-auto pt-4 border-t border-black/5">
                    <span className="text-xs font-display font-bold tracking-widest uppercase text-black/30 group-hover:text-black/60 transition-colors">
                      קרא עוד →
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 4 — ENHANCED PERFORMANCE
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 border-t border-black/5 px-6 sm:px-12 md:px-24 py-24 md:py-32">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          {/* Text */}
          <div className="w-full md:w-3/5 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-8"
            >
              [ 01 ]
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8"
            >
              שותפים אסטרטגיים לצמיחה שלך
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-base text-black/50 leading-relaxed max-w-md mb-12"
            >
              מעטפת פתרונות של 360 מעלות — אנחנו לא רק מייצרים מוצרים, אנחנו בונים מותגים מנצחים. מהפורמולה ועד לאריזה, עיצוב ותקנון.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-3"
            >
              {["פיתוח פורמולות מותאמות אישית", "תקינה בינלאומית GMP", "אריזה ועיצוב מוצר", "ליווי רגולטורי מלא"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-black/70">
                  <Check size={14} className="text-[#E67E22] shrink-0" />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-2/5 aspect-[4/5] overflow-hidden bg-[#f5f5f3] shrink-0"
          >
            <img
              src="/partners.jpg"
              alt="שותפות אסטרטגית קוסמטיקה"
              className="w-full h-full object-cover"
            />
          </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 4 — WHAT MAKES IT SPECIAL (STATS)
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 border-t border-black/5 px-6 sm:px-12 md:px-24 py-24 md:py-32" dir="ltr">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-16 items-start">

              {/* Left: title */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:w-1/3"
              >
                <p className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-6">[ What makes it special ]</p>
                <h2 className="text-3xl md:text-4xl font-bold leading-[1.2] tracking-tight">מה הופך אותנו<br />למיוחדים</h2>
              </motion.div>

              {/* Right: stat + bar */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="md:w-2/3"
              >
                <div className="text-[80px] md:text-[120px] font-bold leading-none text-black/10 mb-2 tracking-tighter select-none">
                  40%
                </div>
                <p className="font-bold text-base md:text-lg mb-2">שיפור מוכח בלחות העור</p>
                <p className="text-black/50 text-sm mb-10 max-w-md">
                  הפורמולות שלנו מכילות ריכוז גבוה של מינרלי ים המלח — המעניק שיפור של 40% בלחות העור לעומת מוצרים סטנדרטיים.
                </p>

                {/* Comparison bars */}
                <div className="flex flex-col gap-4 max-w-md">
                  <div>
                    <div className="flex justify-between text-xs text-black/40 mb-1.5">
                      <span>מוצר רגיל</span>
                      <span>60%</span>
                    </div>
                    <div className="h-1.5 bg-black/10 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "60%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                        className="h-full bg-black/20 rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#E67E22] font-bold">Sea of Spa Serum</span>
                      <span className="text-[#E67E22] font-bold">+40%</span>
                    </div>
                    <div className="h-1.5 bg-black/10 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                        className="h-full bg-[#E67E22] rounded-full"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-black/30 text-[10px] mt-4 tracking-widest uppercase">[ IN VITRO STUDIES ]</p>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 5 — WHAT'S INSIDE
        ══════════════════════════════════════ */}
        <section className="bg-[#f0efed] text-black relative z-20 overflow-hidden py-24 md:py-36" dir="ltr">

          {/* Ghost background text */}
          <div className="absolute top-8 left-0 right-0 flex justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[10vw] font-bold text-black/[0.06] leading-none whitespace-nowrap tracking-tight">
              What's Inside?
            </span>
          </div>

          {/* Molecule image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center mb-16 px-6"
          >
            <img
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1200"
              alt="מולקולות"
              referrerPolicy="no-referrer"
              className="w-full max-w-xl object-contain mix-blend-multiply opacity-80"
            />
          </motion.div>

          {/* Table */}
          <div className="px-6 sm:px-12 md:px-24 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4 pb-3 border-b border-black/15 mb-1"
            >
              {["INGREDIENT", "FORMULA", "FUNCTION"].map((h) => (
                <span key={h} className="text-[10px] font-display font-bold tracking-[0.25em] text-black/35 uppercase">{h}</span>
              ))}
            </motion.div>

            {[
              { ingredient: "Dead Sea Minerals", formula: "[MgCl₂·KCl·NaCl]",  fn: "Deep skin nourishment & cell renewal" },
              { ingredient: "Hyaluronic Acid",   formula: "[C₁₄H₂₁NO₁₁]",      fn: "Intense hydration & wrinkle filling" },
              { ingredient: "Vitamin C",          formula: "[C₆H₈O₆]",          fn: "Antioxidant protection & brightening" },
              { ingredient: "Argan Oil",           formula: "[C₁₈H₃₄O₂]",       fn: "Nourishment & radiant skin barrier" },
            ].map(({ ingredient, formula, fn }, i) => (
              <motion.div
                key={ingredient}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="grid grid-cols-3 gap-4 py-5 border-b border-black/8 hover:bg-black/[0.02] transition-colors"
              >
                <span className="text-sm font-medium">{ingredient}</span>
                <span className="text-sm text-black/45 font-mono">{formula}</span>
                <span className="text-sm text-black/55">{fn}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 6 — PRODUCT LINES
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 px-6 sm:px-12 md:px-24 py-24 md:py-32" dir="rtl">
          <div className="max-w-6xl mx-auto">

            {/* Header row */}
            <div className="flex justify-between items-end mb-16 border-b border-black/8 pb-6">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-5xl font-bold leading-[1.2] tracking-tight"
              >
                סדרות המוצרים<br />הפופולאריות שלנו
              </motion.h2>

              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 text-xs font-display font-bold tracking-widest uppercase text-black/40 hover:text-black transition-colors shrink-0"
              >
                צפה בהכל
                <ArrowLeft size={14} />
              </motion.button>
            </div>

            <div className="flex flex-col md:flex-row gap-12 items-start">

              {/* Filters */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-row md:flex-col gap-2 md:gap-1 md:min-w-[140px]"
              >
                {[
                  { label: "שיער", count: 12 },
                  { label: "עור",  count: 20 },
                  { label: "גוף",  count: 15 },
                  { label: "כל המוצרים", count: 47 },
                ].map(({ label, count }, i) => (
                  <button
                    key={label}
                    className={`text-sm py-2 text-right transition-colors ${i === 3 ? "text-black font-medium" : "text-black/40 hover:text-black"}`}
                  >
                    {label} <span className="text-[#C4A882] text-xs">[{count}]</span>
                  </button>
                ))}
              </motion.div>

              {/* 2 Product Cards */}
              <div className="flex-1 grid grid-cols-2 gap-6">
                {[
                  {
                    img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800",
                    title: "סרום מינרלים ים המלח",
                    desc: "סרום מרוכז עם מינרלים טבעיים לחידוש ולחות עמוקה",
                    tag: "bestseller",
                  },
                  {
                    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
                    title: "קרם לחות פרימיום",
                    desc: "פורמולה מתקדמת לעור רך ומוזן לאורך כל היום",
                    tag: "new",
                  },
                ].map(({ img, title, desc, tag }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#f5f5f3] mb-4 relative">
                      <img
                        src={img}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                      />
                      <span className="absolute top-3 right-3 text-[9px] font-display font-bold tracking-widest uppercase bg-white px-2 py-1 text-black/60">
                        {tag === "bestseller" ? "נמכר ביותר" : "חדש"}
                      </span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-sm md:text-base mb-1">{title}</h3>
                        <p className="text-black/40 text-xs md:text-sm leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 7 — CASE STUDIES
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 border-t border-black/8 px-6 sm:px-12 md:px-24 py-24 md:py-32" dir="rtl">
          <div className="max-w-6xl mx-auto">

            {/* Section header */}
            <div className="flex justify-between items-end border-b border-black/8 pb-6 mb-20">
              <div>
                <p className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-3">[ Case Study ]</p>
                <h2 className="text-3xl md:text-5xl font-bold leading-[1.2] tracking-tight">סיפורי הצלחה</h2>
              </div>
              <span className="text-black/25 text-xs font-display font-bold tracking-widest uppercase hidden md:block">Portfolio</span>
            </div>

            {/* Cases */}
            <div className="flex flex-col gap-24">
              {[
                {
                  index: "01",
                  brand: "Oliere Paris",
                  url: "https://oliereparis.com/",
                  category: "Luxury Boutique · Paris, France",
                  headline: "כיצד בנינו מותג בוטיק יוקרתי עם זהות פריזאית",
                  body: "מותג בוטיק בינלאומי עם ניחוחות פריזאיים ורכיבים ברמה גבוהה. Sea of Spa פיתחה עבורם פורמולות אנטי-אייג'ינג ייחודיות ואריזות זכוכית מותאמות אישית שעמדו בתקינה האירופאית.",
                  stats: [
                    { num: "3×",  label: "גידול במכירות תוך שנה" },
                    { num: "12",  label: "פורמולות מותאמות אישית" },
                  ],
                  tags: ["פורמולות אנטי-אייג'ינג", "אריזות זכוכית יוקרתיות", "תקינת EU"],
                  img: "/oliere.webp",
                },
                {
                  index: "02",
                  brand: "Redefine",
                  url: "https://redefine-hair.com/",
                  category: "Pharma Retail · Israel",
                  headline: "כיצד הכנסנו מותג שיער לרשתות הפארם הגדולות",
                  body: "מותג שיער וגוף לרשתות פארם. Sea of Spa ליוותה את Redefine מהפורמולה הראשונה ועד לייצור בנפחים גדולים, תוך התאמת תמחור לשוק הקמעונאי הרחב.",
                  stats: [
                    { num: "500K", label: "יחידות ברבעון" },
                    { num: "40%",  label: "חיסכון בעלויות ייצור" },
                  ],
                  tags: ["ייצור בנפחים גדולים", "התאמת תמחור", "רשתות פארם"],
                  img: "/redefine.webp",
                },
              ].map((cs, i) => (
                <motion.div
                  key={cs.brand}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  {/* Label row */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-display font-bold tracking-[0.3em] uppercase text-black/30">
                      {cs.index} — {cs.category}
                    </span>
                    <a
                      href={cs.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-display font-bold tracking-widest uppercase text-[#E67E22] hover:opacity-70 transition-opacity"
                    >
                      {cs.brand} ↗
                    </a>
                  </div>

                  {/* Brand name */}
                  <h3 className="text-3xl md:text-5xl font-bold leading-[1.15] tracking-tight mb-10">
                    {cs.headline}
                  </h3>

                  {/* Image + content split */}
                  <div className={`flex flex-col md:flex-row${i % 2 === 1 ? "-reverse" : ""} gap-0 border border-black/8`}>

                    {/* Image */}
                    <div className="w-full md:w-3/5 h-[260px] md:h-[380px] overflow-hidden bg-[#f5f5f3] group">
                      <img
                        src={cs.img}
                        alt={cs.brand}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    {/* Right panel */}
                    <div className="w-full md:w-2/5 flex flex-col justify-between p-8 md:p-10 border-t md:border-t-0 border-black/8"
                      style={{ borderInlineStart: "1px solid rgba(0,0,0,0.08)" }}
                    >
                      <p className="text-black/50 text-sm leading-relaxed mb-8">{cs.body}</p>

                      {/* Stats */}
                      <div className="flex gap-8 mb-8">
                        {cs.stats.map(({ num, label }) => (
                          <div key={num}>
                            <div className="text-4xl md:text-5xl font-bold leading-none mb-1">{num}</div>
                            <div className="text-black/40 text-xs leading-relaxed">{label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 pt-6 border-t border-black/8">
                        {cs.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-display font-bold tracking-wide uppercase px-3 py-1.5 border border-black/12 text-black/40">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION 8 — CLIENT STORIES
        ══════════════════════════════════════ */}
        <section className="bg-[#f0efed] text-black relative z-20 overflow-hidden py-24 md:py-32 px-6 sm:px-12 md:px-24" dir="rtl">

          {/* Ghost background text */}
          <div className="absolute top-8 left-0 right-0 flex justify-center pointer-events-none select-none overflow-hidden" dir="ltr">
            <span className="text-[9vw] font-bold text-black/[0.06] leading-none whitespace-nowrap tracking-tight">
              Client Stories
            </span>
          </div>

          <div className="max-w-6xl mx-auto relative">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-6"
            >
              [ לקוחות מרוצים ]
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-5xl font-bold mb-16 tracking-tight"
            >
              מה הלקוחות<br />אומרים עלינו
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400",
                  name: "שרה כהן",
                  role: "מייסדת מותג קוסמטיקה",
                  quote: "Sea of Spa הפכו את החלום שלי למציאות. הם ליוו אותי מהפורמולה הראשונה ועד לאריזה הסופית.",
                },
                {
                  img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
                  name: "יעל לוי",
                  role: "קניינת רשת קמעונאית",
                  quote: "איכות המוצרים גבוהה יוצאת דופן, והצוות מקצועי ואמין. שותפות עסקית אמיתית.",
                },
                {
                  img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
                  name: "נועה אבני",
                  role: "יזמת בתחום הbrand",
                  quote: "תוך חודשיים השקנו קו מוצרים שלם. המהירות והגמישות שלהם מדהימות.",
                },
              ].map(({ img, name, role, quote }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="bg-white p-6 flex flex-col gap-4"
                >
                  <p className="text-black/70 text-sm leading-relaxed flex-1">"{quote}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                    <img src={img} alt={name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-sm">{name}</div>
                      <div className="text-black/40 text-xs">{role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION — BRAND BUILDER CTA
        ══════════════════════════════════════ */}
        <section className="bg-white text-black relative z-20 border-t border-black/8 px-6 sm:px-12 md:px-24 py-24 md:py-32" dir="rtl">
          <div className="max-w-6xl mx-auto">

            {/* Header */}
            <div className="flex justify-between items-end border-b border-black/8 pb-6 mb-16">
              <div>
                <p className="text-[#E67E22] font-display font-bold tracking-[0.3em] uppercase text-xs mb-3">[ כלי אינטראקטיבי ]</p>
                <h2 className="text-3xl md:text-5xl font-bold leading-[1.2] tracking-tight">אשף לבניית מותג</h2>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col md:flex-row items-start gap-16">

              {/* Left: description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:w-1/2"
              >
                <p className="text-black/50 text-base leading-relaxed mb-10">
                  כלי אפיון לסדרת מוצרים — תוך מספר דקות תגדיר את הבסיס למותג שלך ותקבל תמונה ברורה של הכיוון.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { num: "01", label: "קהל יעד" },
                    { num: "02", label: "רכיבים" },
                    { num: "03", label: "סוגי מוצרים" },
                    { num: "04", label: "אריזות" },
                  ].map(({ num, label }) => (
                    <div key={num} className="flex items-center gap-3 py-4 border-b border-black/8">
                      <span className="text-[10px] font-display font-bold text-[#E67E22]">{num}</span>
                      <span className="text-sm font-medium">{label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right: CTA card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="md:w-1/2 bg-[#f5f5f3] p-10 md:p-12 flex flex-col gap-8"
              >
                <div>
                  <p className="text-2xl md:text-3xl font-bold mb-3 leading-snug">בנה את המותג שלך — חינם</p>
                  <p className="text-black/45 text-sm leading-relaxed">
                    ענה על 4 שאלות פשוטות וקבל אפיון ראשוני מותאם אישית שתוכל לשלוח לצוות שלנו.
                  </p>
                </div>
                <button
                  onClick={openWizard}
                  className="self-start px-8 py-4 bg-black text-white text-xs font-display font-bold tracking-widest uppercase hover:bg-[#E67E22] transition-colors duration-300"
                >
                  התחל אפיון עכשיו →
                </button>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            FOOTER
        ══════════════════════════════════════ */}
        <footer className="bg-[#0a0a0a] text-white relative z-20 px-6 sm:px-12 md:px-24 pt-20 pb-10" dir="rtl">
          <div className="max-w-6xl mx-auto">
            {/* Big brand name */}
            <div className="overflow-hidden mb-16 border-b border-white/10 pb-16">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-[10vw] font-display font-bold leading-none tracking-tighter text-white/10 select-none"
              >
                SEA OF SPA
              </motion.div>
            </div>

            {/* Footer links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {[
                { title: "אודות", links: ["הסיפור שלנו", "המפעל", "טכנולוגיה"] },
                { title: "שירותים", links: ["פיתוח פורמולות", "ייצור", "אריזה"] },
                { title: "צור קשר", links: ["info@seaofspa.com", "+972-3-000-0000", "ישראל"] },
                { title: "עקוב אחרינו", links: ["Instagram", "LinkedIn", "Facebook"] },
              ].map(({ title, links }) => (
                <div key={title}>
                  <div className="text-white/30 text-[10px] font-display font-bold tracking-[0.3em] uppercase mb-4">{title}</div>
                  {links.map((l) => (
                    <div key={l} className="text-white/60 text-sm mb-2 hover:text-white transition-colors cursor-pointer">{l}</div>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-white/20 text-xs border-t border-white/5 pt-8">
              <span>© 2024 Sea of Spa. כל הזכויות שמורות.</span>
              <span className="font-display tracking-widest">SEA OF SPA_</span>
            </div>
          </div>
        </footer>

      </div>

      {/* ══════════════════════════════════════
          WIZARD OVERLAY
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {wizardOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWizardOpen(false)}
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
            dir="rtl"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-black w-full max-w-xl shadow-2xl"
            >
              {!wizardDone ? (
                <>
                  {/* Top bar */}
                  <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-black/8">
                    <div>
                      <p className="text-[9px] font-display font-bold tracking-[0.3em] uppercase text-[#E67E22] mb-1">
                        אשף בניית מותג
                      </p>
                      <div className="flex gap-1.5 mt-2">
                        {WIZARD_STEPS.map((_, i) => (
                          <div
                            key={i}
                            className="h-0.5 w-8 transition-colors duration-300"
                            style={{ background: i <= step ? "#E67E22" : "rgba(0,0,0,0.1)" }}
                          />
                        ))}
                      </div>
                    </div>
                    <button onClick={() => setWizardOpen(false)} className="text-black/25 hover:text-black transition-colors p-1">
                      <X size={16} />
                    </button>
                  </div>

                  {/* Step body */}
                  <div className="px-8 py-8">
                    <p className="text-[9px] font-display font-bold tracking-[0.3em] uppercase text-black/30 mb-4">
                      שלב {step + 1} / {WIZARD_STEPS.length}
                    </p>
                    <h3 className="text-2xl font-bold mb-1 tracking-tight">{currentStep.title}</h3>
                    <p className="text-black/40 text-sm mb-7">{currentStep.subtitle}</p>

                    <div className="grid grid-cols-2 gap-2 mb-8">
                      {currentStep.options.map((option) => {
                        const selected = currentSelections.includes(option);
                        return (
                          <button
                            key={option}
                            onClick={() => toggleOption(currentStep.id, option)}
                            className={`px-4 py-3 text-sm text-right border transition-all duration-150 flex items-center justify-between gap-2 ${
                              selected
                                ? "border-[#E67E22] bg-[#E67E22]/6 text-black font-medium"
                                : "border-black/10 text-black/55 hover:border-black/25 hover:text-black"
                            }`}
                          >
                            <span>{option}</span>
                            <span className={`w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${selected ? "border-[#E67E22] bg-[#E67E22]" : "border-black/15"}`}>
                              {selected && <Check size={10} className="text-white" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Nav */}
                    <div className="flex items-center justify-between pt-5 border-t border-black/8">
                      <button
                        onClick={() => step > 0 && setStep(step - 1)}
                        className={`text-xs font-display font-bold tracking-widest uppercase transition-colors flex items-center gap-1 ${step === 0 ? "text-black/15 pointer-events-none" : "text-black/35 hover:text-black"}`}
                      >
                        ← הקודם
                      </button>
                      <button
                        onClick={() => step < WIZARD_STEPS.length - 1 ? setStep(step + 1) : setWizardDone(true)}
                        className="px-7 py-2.5 bg-black text-white text-xs font-display font-bold tracking-widest uppercase hover:bg-[#E67E22] transition-colors duration-250"
                      >
                        {step < WIZARD_STEPS.length - 1 ? "הבא ←" : "סיים ←"}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* Summary */
                <>
                  <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-black/8">
                    <div>
                      <p className="text-[9px] font-display font-bold tracking-[0.3em] uppercase text-[#E67E22] mb-1">האפיון שלך</p>
                      <h3 className="text-xl font-bold tracking-tight">הפרופיל מוכן!</h3>
                    </div>
                    <button onClick={() => setWizardOpen(false)} className="text-black/25 hover:text-black transition-colors p-1">
                      <X size={16} />
                    </button>
                  </div>

                  <div className="px-8 py-8">
                    <div className="flex flex-col gap-0 mb-8 border border-black/8">
                      {WIZARD_STEPS.map((s, i) => (
                        <div key={s.id} className={`flex gap-6 px-5 py-4 ${i < WIZARD_STEPS.length - 1 ? "border-b border-black/6" : ""}`}>
                          <span className="text-[9px] font-display font-bold tracking-[0.2em] uppercase text-black/30 w-20 shrink-0 pt-0.5">{s.title}</span>
                          <div className="flex flex-wrap gap-1.5">
                            {(selections[s.id] ?? []).length > 0
                              ? (selections[s.id]).map((sel) => (
                                  <span key={sel} className="text-xs px-2.5 py-1 bg-[#E67E22]/10 text-[#E67E22] font-medium">{sel}</span>
                                ))
                              : <span className="text-xs text-black/20 italic">לא נבחר</span>
                            }
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={openWizard}
                        className="flex-1 px-5 py-3 border border-black/12 text-xs font-display font-bold tracking-widest uppercase text-black/40 hover:border-black/30 hover:text-black transition-colors"
                      >
                        התחל מחדש
                      </button>
                      <button
                        onClick={() => setWizardOpen(false)}
                        className="flex-1 px-6 py-3 bg-black text-white text-xs font-display font-bold tracking-widest uppercase hover:bg-[#E67E22] transition-colors duration-300"
                      >
                        שלח לייעוץ →
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
