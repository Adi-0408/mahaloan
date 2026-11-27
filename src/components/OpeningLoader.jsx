import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Building2 } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";

const CURTAIN_EASE = [0.76, 0, 0.24, 1];
const RING_RADIUS = 38;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function OpeningLoader({ onStartExit, onFinished }) {
  const { lang, siteSettings } = useLoan();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(reduceMotion ? 100 : 8);

  const dismiss = () => {
    setProgress(100);
    setVisible(false);
    onStartExit?.();
  };

  useEffect(() => {
    if (!visible) return undefined;

    if (reduceMotion) {
      const quickTimer = setTimeout(() => dismiss(), 260);
      return () => clearTimeout(quickTimer);
    }

    const startTime = performance.now();
    const totalDuration = 1650;
    let frameId = 0;
    let doneTimer = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / totalDuration);
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setProgress(Math.max(8, Math.round(eased * 100)));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => {
          setVisible(false);
          onStartExit?.();
        }, 160);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(doneTimer);
    };
  }, [reduceMotion, visible]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const companyName = pickLang(lang, {
    mr: siteSettings?.companyNameMr || "महालोन",
    hi: siteSettings?.companyNameHi || "महालोन",
    en: siteSettings?.companyNameEn || "MahaLoan",
  });

  const strokeOffset =
    RING_CIRCUMFERENCE - (progress / 100) * RING_CIRCUMFERENCE;

  return (
    <AnimatePresence onExitComplete={() => onFinished?.()}>
      {visible && (
        <motion.div
          key="mahaloan-opening-curtain"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: CURTAIN_EASE },
          }}
          className="nova-paper-grain fixed inset-0 z-50 flex flex-col justify-between bg-[#171715] text-[#fbfaf7] px-6 sm:px-10 lg:px-16 py-7 sm:py-9 overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label={pickLang(lang, {
            mr: "महालोन फायनान्स लोड होत आहे",
            hi: "महालोन फाइनेंस लोड हो रहा है",
            en: "Loading MahaLoan Finance",
          })}
        >
          {/* Subtle burnished-tan editorial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(174,136,107,0.16) 0%, rgba(23,23,21,0) 62%)",
            }}
          />

          {/* Top bar with Skip control only */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-end"
          >
            <button
              type="button"
              onClick={dismiss}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#262420] hover:bg-[#ae886b] text-[#dfc4ad] hover:text-[#171715] border border-white/15 px-4 py-2 text-xs font-bold transition-all duration-300 cursor-pointer"
            >
              <span>
                {pickLang(lang, {
                  mr: "वगळा",
                  hi: "स्किप करें",
                  en: "Skip Intro",
                })}
              </span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          {/* Centerpiece: Logo & Company Name */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -22,
              scale: 0.97,
              transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-xl mx-auto text-center flex flex-col items-center"
          >
            <div className="relative w-24 h-24 flex items-center justify-center mb-6">
              <svg
                className="w-24 h-24 -rotate-90"
                viewBox="0 0 88 88"
                aria-hidden="true"
              >
                <circle
                  cx="44"
                  cy="44"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="44"
                  cy="44"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#dfc4ad"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeOffset}
                  style={{ transition: "stroke-dashoffset 80ms linear" }}
                />
              </svg>
              <div className="absolute inset-3 rounded-full bg-[#24221e] border border-[#ae886b]/35 flex items-center justify-center text-[#dfc4ad] shadow-inner">
                <Building2 className="w-8 h-8" />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.04em] text-[#fbfaf7]">
              {companyName}
            </h1>
          </motion.div>

          {/* Bottom sleek loading bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.25 } }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md mx-auto pb-2"
          >
            <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#896347] via-[#ae886b] to-[#dfc4ad]"
                style={{
                  width: `${progress}%`,
                  transition: "width 80ms linear",
                }}
              />
            </div>
          </motion.div>

          {/* Subtle burnished bottom seam line visible during curtain lift */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-[#ae886b]/55"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
