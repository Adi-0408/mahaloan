import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  AnimatedINR,
  EDITORIAL_EASE,
  Reveal,
  RollButton,
  ScrollFocusFrame,
  TactileSlider,
} from "./motion/MotionPrimitives.jsx";

const AMOUNT_PRESETS = [
  { labelMr: "₹5 लाख", labelHi: "₹5 लाख", labelEn: "₹5 Lakh", val: 500000 },
  { labelMr: "₹15 लाख", labelHi: "₹15 लाख", labelEn: "₹15 Lakh", val: 1500000 },
  { labelMr: "₹30 लाख", labelHi: "₹30 लाख", labelEn: "₹30 Lakh", val: 3000000 },
  { labelMr: "₹50 लाख", labelHi: "₹50 लाख", labelEn: "₹50 Lakh", val: 5000000 },
];

const RATE_PRESETS = [
  { labelMr: "7.0% (कृषी)", labelHi: "7.0% (कृषि)", labelEn: "7.0% (Kisan)", val: 7 },
  { labelMr: "8.4% (गृह)", labelHi: "8.4% (गृह)", labelEn: "8.4% (Home)", val: 8.4 },
  { labelMr: "10.5% (पर्सनल)", labelHi: "10.5% (पर्सनल)", labelEn: "10.5% (Personal)", val: 10.5 },
  { labelMr: "11.2% (व्यवसाय)", labelHi: "11.2% (व्यापार)", labelEn: "11.2% (Business)", val: 11.2 },
];

export function EmiCalculatorSection() {
  const { lang, calculateEmi, openApplyModal } = useLoan();
  const [principal, setPrincipal] = useState(1500000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(10);

  const months = tenureYears * 12;
  const monthlyEmi = calculateEmi(principal, annualRate, months);
  const totalRepayment = monthlyEmi * months;
  const totalInterest = Math.max(0, totalRepayment - principal);
  const principalPercent =
    totalRepayment > 0 ? Math.round((principal / totalRepayment) * 100) : 50;
  const interestPercent = 100 - principalPercent;

  return (
    <section id="calculator" className="py-20 lg:py-24 bg-[#fbfaf7] relative">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-14">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "सुलभ आर्थिक नियोजन",
                hi: "स्मार्ट वित्तीय योजना",
                en: "Smart Loan Planner",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "स्मार्ट कर्ज EMI कॅल्क्युलेटर",
              hi: "स्मार्ट ऋण EMI कैलकुलेटर",
              en: "Interactive Loan EMI Calculator",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "तुमच्या सोयीनुसार कर्ज रक्कम, व्याजदर आणि कालावधी निवडून मासिक हप्त्याचे (EMI) अचूक गणित करा.",
              hi: "अपनी सुविधा के अनुसार ऋण राशि, ब्याज दर और अवधि चुनकर मासिक किस्त (EMI) का सटीक हिसाब करें।",
              en: "Estimate your monthly installment, total interest, and complete repayment breakdown in real time.",
            })}
          </p>
        </Reveal>

        <ScrollFocusFrame yRange={30} minScale={0.968}>
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 bg-[#fffdfa] rounded-[28px] p-5 sm:p-8 lg:p-10 border border-[#e0dcd5] shadow-[0_24px_56px_-34px_rgba(23,23,21,0.14)]">
            <div className="lg:col-span-7 space-y-8 py-2">
              <div className="space-y-3">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <label className="text-sm font-bold text-[#32322e]">
                    {pickLang(lang, {
                      mr: "कर्ज रक्कम (Loan Amount)",
                      hi: "ऋण राशि (Loan Amount)",
                      en: "Loan Amount",
                    })}
                  </label>
                  <AnimatedINR
                    value={principal}
                    className="text-2xl font-black text-[#896347]"
                  />
                </div>

                <TactileSlider
                  min={50000}
                  max={15000000}
                  step={50000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  ariaLabel={pickLang(lang, {
                    mr: "कर्ज रक्कम",
                    hi: "ऋण राशि",
                    en: "Loan Amount",
                  })}
                />

                <div className="flex justify-between text-xs text-[#6e6c63] tabular-nums">
                  <span>
                    {pickLang(lang, {
                      mr: "₹५० हजार",
                      hi: "₹50 हजार",
                      en: "₹50K",
                    })}
                  </span>
                  <span>
                    {pickLang(lang, {
                      mr: "₹७५ लाख",
                      hi: "₹75 लाख",
                      en: "₹75 Lakh",
                    })}
                  </span>
                  <span>
                    {pickLang(lang, {
                      mr: "₹१.५ कोटी",
                      hi: "₹1.5 करोड़",
                      en: "₹1.5 Cr",
                    })}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {AMOUNT_PRESETS.map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setPrincipal(preset.val)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        principal === preset.val
                          ? "bg-[#171715] text-white shadow-xs"
                          : "bg-[#f3efe7] text-[#4b4b45] hover:bg-[#e7dfd3] border border-[#e0dcd5]"
                      }`}
                    >
                      {pickLang(lang, {
                        mr: preset.labelMr,
                        hi: preset.labelHi,
                        en: preset.labelEn,
                      })}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <label className="text-sm font-bold text-[#32322e]">
                    {pickLang(lang, {
                      mr: "वार्षिक व्याजदर (Interest Rate % p.a.)",
                      hi: "वार्षिक ब्याज दर (Interest Rate % p.a.)",
                      en: "Interest Rate (% p.a.)",
                    })}
                  </label>
                  <div className="text-2xl font-black text-[#896347] tabular-nums">
                    {annualRate.toFixed(1)}%
                  </div>
                </div>

                <TactileSlider
                  min={6.5}
                  max={20}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  ariaLabel={pickLang(lang, {
                    mr: "वार्षिक व्याजदर",
                    hi: "वार्षिक ब्याज दर",
                    en: "Interest Rate",
                  })}
                />

                <div className="flex justify-between text-xs text-[#6e6c63] tabular-nums">
                  <span>6.5%</span>
                  <span>13.0%</span>
                  <span>20.0%</span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {RATE_PRESETS.map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setAnnualRate(preset.val)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        annualRate === preset.val
                          ? "bg-[#896347] text-white shadow-xs"
                          : "bg-[#f3efe7] text-[#4b4b45] hover:bg-[#e7dfd3] border border-[#e0dcd5]"
                      }`}
                    >
                      {pickLang(lang, {
                        mr: preset.labelMr,
                        hi: preset.labelHi,
                        en: preset.labelEn,
                      })}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <label className="text-sm font-bold text-[#32322e]">
                    {pickLang(lang, {
                      mr: "कर्ज कालावधी (Loan Tenure)",
                      hi: "ऋण अवधि (Loan Tenure)",
                      en: "Loan Tenure",
                    })}
                  </label>
                  <div className="text-sm sm:text-base font-bold text-[#171715] bg-[#f3efe7] px-3.5 py-1.5 rounded-full border border-[#e0dcd5] tabular-nums">
                    {tenureYears}{" "}
                    {pickLang(lang, {
                      mr: "वर्षे",
                      hi: "वर्ष",
                      en: "Years",
                    })}{" "}
                    ({months}{" "}
                    {pickLang(lang, {
                      mr: "महिने",
                      hi: "महीने",
                      en: "Months",
                    })}
                    )
                  </div>
                </div>

                <TactileSlider
                  min={1}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  ariaLabel={pickLang(lang, {
                    mr: "कर्ज कालावधी",
                    hi: "ऋण अवधि",
                    en: "Loan Tenure",
                  })}
                />

                <div className="flex justify-between text-xs text-[#6e6c63]">
                  <span>
                    1 {pickLang(lang, { mr: "वर्ष", hi: "वर्ष", en: "Yr" })}
                  </span>
                  <span>
                    15 {pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Yrs" })}
                  </span>
                  <span>
                    30 {pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Yrs" })}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 nova-paper-grain flex flex-col justify-between bg-[#171715] text-[#fbfaf7] p-6 sm:p-8 rounded-[24px] border border-white/10">
              <div className="space-y-6">
                <div className="text-center pb-6 border-b border-white/12">
                  <span className="text-[11px] uppercase font-bold text-[#dfc4ad] tracking-[0.14em]">
                    {pickLang(lang, {
                      mr: "तुमचा मासिक हप्ता (Monthly EMI)",
                      hi: "आपकी मासिक किस्त (Monthly EMI)",
                      en: "Your Monthly EMI",
                    })}
                  </span>
                  <div className="text-4xl font-black text-white mt-2">
                    <AnimatedINR value={monthlyEmi} />
                  </div>
                  <p className="text-xs text-[#bcb8af] mt-1.5">
                    {pickLang(lang, {
                      mr: `${months} महिन्यांसाठी नियमित हप्ता`,
                      hi: `${months} महीनों के लिए नियमित मासिक किस्त`,
                      en: `Fixed monthly for ${months} months`,
                    })}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-6">
                  <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 36 36"
                    >
                      <path
                        strokeWidth="4"
                        stroke="rgba(255,255,255,0.12)"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <motion.path
                        strokeWidth="4"
                        strokeLinecap="round"
                        stroke="#dfc4ad"
                        fill="none"
                        initial={false}
                        animate={{
                          strokeDasharray: `${principalPercent}, 100`,
                        }}
                        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-xs font-bold text-white tabular-nums">
                        {principalPercent}%
                      </span>
                      <span className="text-[9px] text-[#bcb8af]">
                        {pickLang(lang, {
                          mr: "मुद्दल",
                          hi: "मूलधन",
                          en: "Principal",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full bg-[#dfc4ad] shrink-0" />
                      <div>
                        <div className="text-[#bcb8af]">
                          {pickLang(lang, {
                            mr: "मुद्दल रक्कम (Principal):",
                            hi: "मूलधन राशि (Principal):",
                            en: "Principal:",
                          })}
                        </div>
                        <div className="font-bold text-white tabular-nums">
                          <AnimatedINR value={principal} /> ({principalPercent}
                          %)
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full bg-white/25 shrink-0" />
                      <div>
                        <div className="text-[#bcb8af]">
                          {pickLang(lang, {
                            mr: "एकूण व्याज (Interest):",
                            hi: "कुल ब्याज (Interest):",
                            en: "Total Interest:",
                          })}
                        </div>
                        <div className="font-bold text-[#dfc4ad] tabular-nums">
                          <AnimatedINR value={totalInterest} /> (
                          {interestPercent}%)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/[0.05] p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
                  <div className="flex flex-wrap justify-between items-center gap-2 text-[#bcb8af]">
                    <span>
                      {pickLang(lang, {
                        mr: "एकूण परतफेड रक्कम:",
                        hi: "कुल भुगतान राशि:",
                        en: "Total Repayment Amount:",
                      })}
                    </span>
                    <span className="text-base font-bold text-white">
                      <AnimatedINR value={totalRepayment} />
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[#9e9a91] text-[11px] tabular-nums">
                    <span>
                      {pickLang(lang, {
                        mr: "कालावधी:",
                        hi: "अवधि:",
                        en: "Tenure:",
                      })}
                    </span>
                    <span>
                      {tenureYears}{" "}
                      {pickLang(lang, {
                        mr: "वर्षे",
                        hi: "वर्ष",
                        en: "Years",
                      })}{" "}
                      ({months}{" "}
                      {pickLang(lang, {
                        mr: "हप्ते",
                        hi: "किस्तें",
                        en: "EMIs",
                      })}
                      )
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <RollButton
                  onClick={() => openApplyModal("home")}
                  className="w-full py-3.5 px-5 bg-[#dfc4ad] hover:bg-[#ead3be] text-[#171715] text-sm font-extrabold"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  {pickLang(lang, {
                    mr: "या हप्त्यासह अर्ज सुरू करा",
                    hi: "इस किस्त के साथ आवेदन शुरू करें",
                    en: "Proceed with this Calculation",
                  })}
                </RollButton>
              </div>
            </div>
          </div>
        </ScrollFocusFrame>
      </div>
    </section>
  );
}
