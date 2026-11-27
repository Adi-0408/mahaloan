import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowRight, Building2, Menu, PhoneCall, X } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import { EDITORIAL_EASE, RollButton } from "./motion/MotionPrimitives.jsx";

const NAV_LINKS = [
  {
    href: "#loans",
    labelMr: "कर्ज प्रकार",
    labelHi: "ऋण योजनाएं",
    labelEn: "Loan Products",
  },
  {
    href: "#calculator",
    labelMr: "EMI कॅल्क्युलेटर",
    labelHi: "EMI कैलकुलेटर",
    labelEn: "EMI Calculator",
  },
  {
    href: "#eligibility",
    labelMr: "पात्रता तपासा",
    labelHi: "पात्रता जांचें",
    labelEn: "Eligibility",
  },
  {
    href: "#process",
    labelMr: "अर्ज पद्धत",
    labelHi: "आवेदन प्रक्रिया",
    labelEn: "How it Works",
  },
  {
    href: "#faqs",
    labelMr: "प्रश्नोत्तरे",
    labelHi: "सवाल-जवाब",
    labelEn: "FAQs",
  },
  {
    href: "#contact",
    labelMr: "संपर्क",
    labelHi: "संपर्क",
    labelEn: "Contact",
  },
];

const LANGUAGES = [
  { code: "mr", label: "मराठी" },
  { code: "hi", label: "हिंदी" },
  { code: "en", label: "EN" },
];

export function Header() {
  const { lang, setLang, openApplyModal, siteSettings } = useLoan();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const announcement = pickLang(lang, {
    mr:
      siteSettings?.topAnnouncementMr ||
      "गृह कर्ज आणि वैयक्तिक कर्जावर शून्य प्रक्रिया शुल्क!",
    hi:
      siteSettings?.topAnnouncementHi ||
      "इस महीने गृह ऋण और व्यक्तिगत ऋण पर शून्य प्रोसेसिंग शुल्क!",
    en:
      siteSettings?.topAnnouncementEn ||
      "Zero Processing Fees on Home and Personal Loans this month!",
  });

  const helpline = siteSettings?.helplinePhone || "+91 80100 61527";
  const companyName = pickLang(lang, {
    mr: siteSettings?.companyNameMr || "महालोन",
    hi: siteSettings?.companyNameHi || "महालोन",
    en: siteSettings?.companyNameEn || "MahaLoan",
  });
  const tagline = pickLang(lang, {
    mr: siteSettings?.taglineMr || "महाराष्ट्र कर्ज व वित्त सेवा",
    hi: siteSettings?.taglineHi || "त्वरित एवं विश्वसनीय ऋण सेवाएं",
    en: siteSettings?.taglineEn || "Fast & Trusted Loan Solutions",
  });

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#fbfaf7]/94 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(23,23,21,0.14)]"
          : "bg-[#fbfaf7]/98"
      }`}
    >
      <div className="bg-[#171715] text-[#e8e3db] text-xs py-1.5">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#ae886b] text-[#171715]">
              {pickLang(lang, { mr: "ऑफर", hi: "ऑफर", en: "Offer" })}
            </span>
            <span className="hidden sm:inline text-[#e8e3db]/90">
              {announcement}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[#e8e3db]/90 ml-auto sm:ml-0">
            <a
              href={`tel:${helpline.replace(/\D/g, "")}`}
              className="flex items-center gap-1.5 hover:text-[#dfc4ad] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#ae886b]" />
              <span className="font-medium tabular-nums">{helpline}</span>
            </a>
            <span className="text-white/20 hidden sm:inline">|</span>
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full bg-[#2a2824] p-0.5 border border-white/10"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#ae886b] text-[#171715]"
                        : "text-[#dfc4ad] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "h-[60px]" : "h-[68px]"
          }`}
        >
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#171715] flex items-center justify-center text-[#dfc4ad] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-rotate-6">
              <Building2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2 leading-none">
                <span className="text-lg xl:text-xl font-black tracking-[-0.04em] text-[#171715]">
                  {companyName}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#f1e7dd] text-[#896347] font-bold border border-[#e0cdbb]">
                  NBFC
                </span>
              </div>
              <p className="text-[11px] text-[#6e6c63] font-medium tracking-wide mt-1 leading-none">
                {tagline}
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-9">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nova-nav-link text-sm xl:text-[15px] font-semibold text-[#32322e] hover:text-[#171715] transition-colors whitespace-nowrap"
              >
                {pickLang(lang, {
                  mr: item.labelMr,
                  hi: item.labelHi,
                  en: item.labelEn,
                })}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <RollButton
              onClick={() => openApplyModal()}
              className="px-5 py-2.5 bg-[#171715] hover:bg-[#2a2924] text-white text-[13px] shadow-[0_10px_20px_-10px_rgba(23,23,21,0.45)]"
              icon={<ArrowRight className="w-4 h-4 text-[#dfc4ad]" />}
            >
              {pickLang(lang, {
                mr: "अर्ज करा",
                hi: "आवेदन करें",
                en: "Apply Now",
              })}
            </RollButton>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={pickLang(lang, {
                mr: "मेनू उघडा",
                hi: "मेनू खोलें",
                en: "Toggle navigation",
              })}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-full text-[#32322e] hover:text-[#171715] hover:bg-[#efeae1] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="relative h-[1.5px] w-full bg-[#e5dfd5]/70 overflow-hidden">
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="h-full w-full bg-gradient-to-r from-[#896347] via-[#ae886b] to-[#dfc4ad]"
        />
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden border-t border-[#e2dcd2] bg-[#fbfaf7] px-5 shadow-xl"
          >
            <div className="pt-3 pb-6 space-y-3">
              <div className="grid grid-cols-3 gap-2 pb-1">
                {LANGUAGES.map((item) => {
                  const active = lang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#171715] text-[#dfc4ad]"
                          : "bg-[#efeae1] text-[#32322e]"
                      }`}
                    >
                      {item.code === "en" ? "English" : item.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-[#171715] hover:bg-[#efeae1] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: item.labelMr,
                      hi: item.labelHi,
                      en: item.labelEn,
                    })}
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-[#e2dcd2] flex flex-col gap-2">
                <RollButton
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openApplyModal();
                  }}
                  className="w-full py-3 bg-[#171715] text-white text-xs"
                >
                  {pickLang(lang, {
                    mr: "ऑनलाइन अर्ज करा",
                    hi: "ऑनलाइन आवेदन करें",
                    en: "Apply Online Now",
                  })}
                </RollButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
