import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  Percent,
  ShieldCheck,
} from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  AnimatedINR,
  EDITORIAL_EASE,
  RollButton,
  RollLink,
  ScrollFocusFrame,
  TactileSlider,
} from "./motion/MotionPrimitives.jsx";

export function HeroSection() {
  const { lang, openApplyModal, calculateEmi, siteSettings, loanProducts } =
    useLoan();
  const [amount, setAmount] = useState(500000);
  const [tenureMonths, setTenureMonths] = useState(36);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    mass: 0.45,
  });

  const copyY = useTransform(smoothProgress, [0, 1], [0, -32]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.72, 1], [1, 0.9, 0.35]);
  const visualY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const visualScale = useTransform(smoothProgress, [0, 1], [1, 0.94]);
  const visualRotate = useTransform(smoothProgress, [0, 1], [-5, 3]);

  const startingRate =
    loanProducts.length > 0 ? parseFloat(loanProducts[0].rate) : 10.5;
  const monthlyEmi = calculateEmi(amount, startingRate, tenureMonths);

  const headlineMr =
    siteSettings?.heroHeadlineMr ||
    "तुमच्या स्वप्नांना द्या पंख, सुलभ आणि खात्रीशीर कर्ज सेवेसह.";
  const headlineHi =
    siteSettings?.heroHeadlineHi ||
    "अपने सपनों को दें उड़ान, सरल और पारदर्शी ऋण सेवा के साथ।";
  const subheadline = pickLang(lang, {
    mr:
      siteSettings?.heroSubheadlineMr ||
      "वैयक्तिक, गृह, व्यवसाय आणि शेती कर्ज आता अत्यंत कमी व्याजदरात (8.4% पासून). 100% डिजिटल आणि पेपरलेस प्रक्रिया.",
    hi:
      siteSettings?.heroSubheadlineHi ||
      "व्यक्तिगत, गृह, व्यापार और कृषि ऋण अब 8.4% वार्षिक से शुरू होने वाली आकर्षक ब्याज दरों पर। 100% डिजिटल और पेपरलेस प्रक्रिया।",
    en:
      siteSettings?.heroSubheadlineEn ||
      "Personal, Home, Business and Agriculture loans at competitive interest rates starting from 8.4% p.a. 100% digital, paperless process.",
  });
  const customers = siteSettings?.statCustomers || "50,000+";
  const rating = siteSettings?.statRating || "4.9 / 5";

  return (
    <section
      id="home"
      ref={heroRef}
      className="nova-paper-grain relative overflow-hidden bg-[#fbfaf7] text-[#171715] pt-5 pb-12 lg:pt-8 lg:pb-16"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="lg:col-span-6 space-y-5 text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="nova-eyebrow nova-eyebrow-left"
            >
              <span>
                {pickLang(lang, {
                  mr: "सर्वात जलद मंजुरी • केवळ 24 तासांत रक्कम",
                  hi: "सबसे तेज स्वीकृति • केवल 24 घंटे में वितरण",
                  en: "Fastest Loan Approval • Disbursal in 24 Hours",
                })}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
              className="text-[clamp(2rem,4.1vw,4rem)] font-bold tracking-[-0.055em] leading-[1.06] text-[#171715]"
            >
              {lang === "mr" ? (
                headlineMr
              ) : lang === "hi" ? (
                <>
                  अपने सपनों को दें{" "}
                  <span className="nova-accent">
                    उड़ान, सरल और पारदर्शी ऋण सेवा के साथ।
                  </span>
                </>
              ) : (
                <>
                  Empower your dreams with{" "}
                  <span className="nova-accent">
                    smart &amp; transparent loans.
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EDITORIAL_EASE }}
              className="text-[15px] sm:text-base text-[#6e6c63] max-w-[640px] leading-[1.78]"
            >
              {subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-3 gap-2 sm:gap-4 border-y border-[#e2dcd2] py-4 max-w-[640px]"
            >
              <div className="flex items-center gap-2.5">
                <div className="hidden sm:flex w-8 h-8 rounded-full bg-[#efe5da] items-center justify-center text-[#896347] shrink-0">
                  <Percent className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#6e6c63] font-semibold">
                    {pickLang(lang, {
                      mr: "व्याजदर",
                      hi: "ब्याज दर",
                      en: "Rates",
                    })}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#171715] mt-0.5 tabular-nums">
                    {loanProducts[0]?.rate || "8.4%"} p.a.
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="hidden sm:flex w-8 h-8 rounded-full bg-[#efe5da] items-center justify-center text-[#896347] shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#6e6c63] font-semibold">
                    {pickLang(lang, {
                      mr: "वितरण",
                      hi: "वितरण",
                      en: "Disbursal",
                    })}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#171715] mt-0.5">
                    {pickLang(lang, {
                      mr: "24 तासांत",
                      hi: "24 घंटे में",
                      en: "In 24 Hours",
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="hidden sm:flex w-8 h-8 rounded-full bg-[#efe5da] items-center justify-center text-[#896347] shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#6e6c63] font-semibold">
                    {pickLang(lang, {
                      mr: "कागदपत्रे",
                      hi: "प्रक्रिया",
                      en: "Process",
                    })}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#171715] mt-0.5">
                    100% Paperless
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <RollButton
                onClick={() => openApplyModal("personal")}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#171715] hover:bg-[#2a2924] text-white text-xs sm:text-sm shadow-[0_14px_28px_-14px_rgba(23,23,21,0.5)]"
                icon={<ArrowRight className="w-4 h-4 text-[#dfc4ad]" />}
              >
                {pickLang(lang, {
                  mr: "झटपट कर्ज अर्ज करा",
                  hi: "तुरंत ऋण आवेदन करें",
                  en: "Apply For Loan Now",
                })}
              </RollButton>

              <RollLink
                href="#calculator"
                className="w-full sm:w-auto px-6 py-3.5 bg-transparent hover:bg-[#efeae1] text-[#171715] border border-[#bdb7ac] text-xs sm:text-sm"
                icon={<Calculator className="w-3.5 h-3.5 text-[#896347]" />}
              >
                {pickLang(lang, {
                  mr: "हप्ता (EMI) मोजा",
                  hi: "EMI कैलकुलेट करें",
                  en: "Calculate EMI",
                })}
              </RollLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EDITORIAL_EASE }}
              className="pt-2 flex flex-wrap items-center gap-5 text-xs text-[#6e6c63]"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-[#171715] text-[#dfc4ad] border-2 border-[#fbfaf7] flex items-center justify-center text-[10px] font-bold">
                    स्
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#896347] text-white border-2 border-[#fbfaf7] flex items-center justify-center text-[10px] font-bold">
                    म
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#ae886b] text-white border-2 border-[#fbfaf7] flex items-center justify-center text-[10px] font-bold">
                    र
                  </div>
                </div>
                <span className="font-medium text-[#4b4b45]">
                  <strong className="text-[#171715] font-bold">
                    {customers}
                  </strong>{" "}
                  {pickLang(lang, {
                    mr: "समाधानी ग्राहक",
                    hi: "संतुष्ट ग्राहक",
                    en: "Borrowers",
                  })}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#ae886b] tracking-tight">★★★★★</span>
                <span className="text-[#171715] font-bold">{rating}</span>
                <span className="text-[#6e6c63]">
                  (
                  {pickLang(lang, {
                    mr: "गुगल रेटिंग",
                    hi: "गूगल रेटिंग",
                    en: "Rating",
                  })}
                  )
                </span>
              </div>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
              style={{ y: visualY, rotate: visualRotate, scale: visualScale }}
              className="nova-hero-frame w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[460px] xl:max-w-[540px] 2xl:max-w-[580px]"
            >
              <img
                src="/assets/nova-hero.jpg"
                alt={pickLang(lang, {
                  mr: "आर्थिक नियोजन करताना व्यावसायिक",
                  hi: "वित्तीय योजना बनाते हुए पेशेवर",
                  en: "Professional planning his next chapter",
                })}
                width={800}
                height={800}
                fetchPriority="high"
                style={{ transform: "rotate(5deg) scale(1.06)" }}
              />
            </motion.div>
          </div>
        </div>

        {/* Quick Loan Estimator Strip with bidirectional scroll-scrub frame */}
        <ScrollFocusFrame className="mt-10 lg:mt-14" yRange={28} minScale={0.97}>
          <div className="rounded-[28px] bg-[#f0ece5] border border-[#e2dcd2] p-5 sm:p-8 lg:p-10 shadow-[0_24px_50px_-34px_rgba(23,23,21,0.16)]">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#dfd8cc]">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#171715] tracking-tight">
                  {pickLang(lang, {
                    mr: "झटपट EMI अंदाज",
                    hi: "तुरंत EMI अनुमान",
                    en: "Quick Loan Estimator",
                  })}
                </h2>
                <p className="text-xs sm:text-sm text-[#6e6c63] mt-1">
                  {pickLang(lang, {
                    mr: "तुमचा हप्ता तपासा आणि थेट अर्ज करा",
                    hi: "अपनी मासिक किस्त देखें और सीधे आवेदन करें",
                    en: "Preview installment & apply directly",
                  })}
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#fffdfa] text-[#896347] text-xs font-bold border border-[#e0cdbb] tabular-nums">
                @ {startingRate}% p.a.
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-center pt-7">
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-7">
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4b4b45]">
                      {pickLang(lang, {
                        mr: "कर्ज रक्कम",
                        hi: "ऋण राशि",
                        en: "Loan Amount",
                      })}
                    </span>
                    <AnimatedINR
                      value={amount}
                      className="text-lg sm:text-xl font-black text-[#896347]"
                    />
                  </div>
                  <TactileSlider
                    min={50000}
                    max={5000000}
                    step={50000}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    ariaLabel={pickLang(lang, {
                      mr: "कर्ज रक्कम",
                      hi: "ऋण राशि",
                      en: "Loan Amount",
                    })}
                  />
                  <div className="flex justify-between text-[11px] text-[#6e6c63] font-medium tabular-nums">
                    <span>₹50,000</span>
                    <span>₹25,00,000</span>
                    <span>₹50,00,000</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-baseline gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4b4b45]">
                      {pickLang(lang, {
                        mr: "कालावधी",
                        hi: "अवधि",
                        en: "Tenure",
                      })}
                    </span>
                    <span className="text-xs font-bold text-[#171715] bg-[#fffdfa] px-3 py-1 rounded-full border border-[#dfd8cc] tabular-nums">
                      {tenureMonths}{" "}
                      {pickLang(lang, {
                        mr: "महिने",
                        hi: "महीने",
                        en: "Months",
                      })}
                    </span>
                  </div>
                  <TactileSlider
                    min={12}
                    max={84}
                    step={6}
                    value={tenureMonths}
                    onChange={(e) => setTenureMonths(Number(e.target.value))}
                    ariaLabel={pickLang(lang, {
                      mr: "कालावधी",
                      hi: "अवधि",
                      en: "Tenure",
                    })}
                  />
                  <div className="flex justify-between text-[11px] text-[#6e6c63] font-medium">
                    <span>
                      1 {pickLang(lang, { mr: "वर्ष", hi: "वर्ष", en: "Yr" })}
                    </span>
                    <span>
                      3{" "}
                      {pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Yrs" })}
                    </span>
                    <span>
                      7{" "}
                      {pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Yrs" })}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <RollButton
                    onClick={() => openApplyModal("personal")}
                    className="px-7 py-3.5 bg-[#171715] hover:bg-[#2a2924] text-white text-xs sm:text-sm"
                    icon={<ChevronRight className="w-4 h-4 text-[#dfc4ad]" />}
                  >
                    {pickLang(lang, {
                      mr: "हा हप्ता निवडून अर्ज करा",
                      hi: "इस EMI के साथ आवेदन करें",
                      en: "Apply with this EMI",
                    })}
                  </RollButton>

                  <div className="flex items-center gap-5 text-xs text-[#6e6c63]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#896347]" />
                      {pickLang(lang, {
                        mr: "शून्य छुपे खर्च",
                        hi: "शून्य छिपे शुल्क",
                        en: "Zero Hidden Fees",
                      })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#896347]" />
                      {pickLang(lang, {
                        mr: "सुरक्षित प्रक्रिया",
                        hi: "सुरक्षित प्रक्रिया",
                        en: "100% Encrypted",
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#e6dfd3] rounded-2xl p-6 text-center space-y-1.5 border border-[#dad1c2]">
                <div className="text-[11px] text-[#6e6c63] font-bold uppercase tracking-widest">
                  {pickLang(lang, {
                    mr: "अपेक्षित मासिक हप्ता (MONTHLY EMI)",
                    hi: "अनुमानित मासिक किस्त (MONTHLY EMI)",
                    en: "ESTIMATED MONTHLY EMI",
                  })}
                </div>
                <div className="text-3xl sm:text-4xl font-black text-[#171715] tracking-tight">
                  <AnimatedINR value={monthlyEmi} />
                  <span className="text-xs text-[#6e6c63] font-medium ml-1.5">
                    /{" "}
                    {pickLang(lang, {
                      mr: "महिना",
                      hi: "माह",
                      en: "month",
                    })}
                  </span>
                </div>
                <div className="text-xs text-[#4b4b45] pt-1">
                  {pickLang(lang, {
                    mr: "एकूण परतफेड:",
                    hi: "कुल भुगतान:",
                    en: "Total Repayment:",
                  })}{" "}
                  <strong className="text-[#171715] font-bold">
                    <AnimatedINR value={monthlyEmi * tenureMonths} />
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </ScrollFocusFrame>
      </div>
    </section>
  );
}
