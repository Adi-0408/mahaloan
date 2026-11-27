import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives.jsx";
import { WhatsAppIcon } from "./WhatsAppIcon.jsx";

export function FloatingWidgets() {
  const { lang, siteSettings, currentView } = useLoan();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (currentView === "admin") return null;

  const whatsappNumber = siteSettings?.whatsappNumber || "918010061527";
  const encodedText = encodeURIComponent(
    pickLang(lang, {
      mr: "नमस्कार, मला महालोन फायनान्स कर्जाबाबत माहिती हवी आहे.",
      hi: "नमस्कार, मुझे महालोन फाइनेंस ऋण योजनाओं के बारे में जानकारी चाहिए।",
      en: "Hello, I would like to inquire about loan options with MahaLoan.",
    }),
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodedText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group flex items-center justify-center gap-0 hover:gap-2 rounded-full bg-[#25D366] text-white h-12 min-w-12 px-3 hover:px-4 shadow-[0_14px_30px_-8px_rgba(37,211,102,0.5)] hover:shadow-[0_18px_36px_-8px_rgba(37,211,102,0.65)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
        title="WhatsApp Support"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0 drop-shadow-xs" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:max-w-[110px] group-hover:pr-1">
          WhatsApp
        </span>
      </a>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.85 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="pointer-events-auto w-12 h-12 rounded-full bg-[#171715] text-[#dfc4ad] hover:bg-[#896347] hover:text-white border border-white/15 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
