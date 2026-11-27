import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Award } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { calculateMaxEligibleLoan } from "../utils/finance.js";
import { pickLang } from "../utils/i18n.js";
import {
  AnimatedINR,
  EDITORIAL_EASE,
  Reveal,
  RollButton,
  ScrollFocusFrame,
  TactileSlider,
} from "./motion/MotionPrimitives.jsx";
import { NovaSelect } from "./NovaSelect.jsx";

function getEligibilityTier(maxLoanAmount, lang) {
  if (maxLoanAmount > 1500000) {
    return {
      key: "excellent",
      badge: pickLang(lang, {
        mr: "उत्कृष्ट पात्रता (Excellent)",
        hi: "उत्कृष्ट पात्रता (Excellent)",
        en: "Excellent Eligibility",
      }),
      color: "text-[#171715] bg-[#dfc4ad] border-[#dfc4ad]",
      message: pickLang(lang, {
        mr: "तुम्ही कमाल कर्ज रकमेसाठी पूर्णपणे पात्र आहात.",
        hi: "आप अधिकतम ऋण राशि के लिए पूरी तरह पात्र हैं।",
        en: "You qualify for premium rates and maximum loan amounts.",
      }),
    };
  }
  if (maxLoanAmount > 500000) {
    return {
      key: "good",
      badge: pickLang(lang, {
        mr: "चांगली पात्रता (Good)",
        hi: "अच्छी पात्रता (Good)",
        en: "Good Eligibility",
      }),
      color: "text-[#dfc4ad] bg-white/10 border-white/20",
      message: pickLang(lang, {
        mr: "तुमचा अर्ज विनातारण जलद मंजूर होऊ शकतो.",
        hi: "आपका आवेदन बिना गारंटी के शीघ्र स्वीकृत हो सकता है।",
        en: "Your application can be swiftly approved without collateral.",
      }),
    };
  }
  if (maxLoanAmount > 100000) {
    return {
      key: "moderate",
      badge: pickLang(lang, {
        mr: "मध्यम पात्रता (Fair)",
        hi: "मध्यम पात्रता (Fair)",
        en: "Moderate Eligibility",
      }),
      color: "text-[#f2d0a4] bg-amber-500/15 border-amber-400/30",
      message: pickLang(lang, {
        mr: "सह-अर्जदार (Co-borrower) जोडल्यास जास्त कर्ज मिळेल.",
        hi: "सह-आवेदक (Co-applicant) जोड़ने से अधिक ऋण मिल सकता है।",
        en: "Adding a co-applicant can boost your borrowing power.",
      }),
    };
  }
  return {
    key: "low",
    badge: pickLang(lang, {
      mr: "कमी पात्रता (Low)",
      hi: "कम पात्रता (Low)",
      en: "Low Capacity",
    }),
    color: "text-red-200 bg-red-500/15 border-red-400/30",
    message: pickLang(lang, {
      mr: "चालू कर्ज कमी करा किंवा सुवर्ण कर्ज निवडा.",
      hi: "मौजूदा ऋण कम करें या गोल्ड लोन का विकल्प चुनें।",
      en: "Consider reducing existing debts or applying for a Gold Loan.",
    }),
  };
}

export function EligibilitySection() {
  const { lang, openApplyModal } = useLoan();
  const [monthlyIncome, setMonthlyIncome] = useState(50000);
  const [existingEmis, setExistingEmis] = useState(10000);
  const [tenureYears, setTenureYears] = useState(5);
  const [expectedRate, setExpectedRate] = useState(10.5);

  const { maxAllowableEmi, maxLoanAmount } = calculateMaxEligibleLoan(
    monthlyIncome,
    existingEmis,
    expectedRate,
    tenureYears,
  );
  const tier = getEligibilityTier(maxLoanAmount, lang);

  return (
    <section
      id="eligibility"
      className="py-20 lg:py-24 bg-[#f3efe7] border-y border-[#e2dcd2] relative"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-14">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "झटपट पात्रता मोजणी",
                hi: "त्वरित पात्रता जांच",
                en: "Instant Eligibility Check",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "तुम्हाला किती कर्ज मिळू शकते?",
              hi: "आपको कितना ऋण मिल सकता है?",
              en: "How Much Loan Can You Get?",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "तुमचे मासिक उत्पन्न आणि चालू हप्ते टाका, आमची स्मार्ट सिस्टीम तुमची कमाल कर्ज मर्यादा त्वरित दाखवेल.",
              hi: "अपनी मासिक आय और वर्तमान EMI दर्ज करें, हमारा स्मार्ट सिस्टम तुरंत आपकी अधिकतम ऋण सीमा दिखाएगा।",
              en: "Enter your monthly earnings and current EMIs to instantly discover your maximum eligible loan limit.",
            })}
          </p>
        </Reveal>

        <ScrollFocusFrame yRange={30} minScale={0.968}>
          <div className="w-full bg-[#fffdfa] rounded-[28px] border border-[#e0dcd5] shadow-[0_24px_56px_-34px_rgba(23,23,21,0.14)] overflow-visible grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 space-y-6 rounded-t-[28px] lg:rounded-l-[28px] lg:rounded-tr-none">
              <div className="space-y-2.5">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <label className="text-sm font-bold text-[#171715]">
                    {pickLang(lang, {
                      mr: "मासिक निव्वळ उत्पन्न (Net Monthly Income)",
                      hi: "मासिक शुद्ध आय (Net Monthly Income)",
                      en: "Net Monthly Income",
                    })}
                  </label>
                  <AnimatedINR
                    value={monthlyIncome}
                    className="text-lg font-black text-[#896347]"
                  />
                </div>
                <TactileSlider
                  min={15000}
                  max={300000}
                  step={5000}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  ariaLabel={pickLang(lang, {
                    mr: "मासिक निव्वळ उत्पन्न",
                    hi: "मासिक शुद्ध आय",
                    en: "Net Monthly Income",
                  })}
                />
                <div className="flex justify-between text-[11px] text-[#6e6c63] tabular-nums">
                  <span>₹15,000</span>
                  <span>₹1,50,000</span>
                  <span>₹3,00,000+</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <label className="text-sm font-bold text-[#171715]">
                    {pickLang(lang, {
                      mr: "सध्याचे इतर चालू हप्ते (Existing Monthly EMIs)",
                      hi: "वर्तमान अन्य मासिक EMI (Existing EMIs)",
                      en: "Existing Monthly EMIs",
                    })}
                  </label>
                  <AnimatedINR
                    value={existingEmis}
                    className="text-lg font-black text-[#32322e]"
                  />
                </div>
                <TactileSlider
                  min={0}
                  max={100000}
                  step={2000}
                  value={existingEmis}
                  onChange={(e) => setExistingEmis(Number(e.target.value))}
                  ariaLabel={pickLang(lang, {
                    mr: "सध्याचे इतर चालू हप्ते",
                    hi: "वर्तमान अन्य मासिक EMI",
                    en: "Existing Monthly EMIs",
                  })}
                />
                <div className="flex justify-between text-[11px] text-[#6e6c63] tabular-nums">
                  <span>
                    {pickLang(lang, {
                      mr: "₹0 (काहीही नाही)",
                      hi: "₹0 (कोई नहीं)",
                      en: "₹0 (None)",
                    })}
                  </span>
                  <span>₹50,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#6e6c63] mb-1.5">
                    {pickLang(lang, {
                      mr: "कर्ज कालावधी",
                      hi: "ऋण अवधि",
                      en: "Tenure",
                    })}
                  </label>
                  <NovaSelect
                    value={tenureYears}
                    onChange={(val) => setTenureYears(Number(val))}
                    ariaLabel={pickLang(lang, {
                      mr: "कर्ज कालावधी",
                      hi: "ऋण अवधि",
                      en: "Tenure",
                    })}
                    className="bg-[#f7f4ee] border-[#d9d3c8]"
                    options={[
                      {
                        value: 1,
                        label: `1 ${pickLang(lang, { mr: "वर्ष", hi: "वर्ष", en: "Year" })}`,
                      },
                      {
                        value: 3,
                        label: `3 ${pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Years" })}`,
                      },
                      {
                        value: 5,
                        label: `5 ${pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Years" })}`,
                      },
                      {
                        value: 7,
                        label: `7 ${pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Years" })}`,
                      },
                      {
                        value: 10,
                        label: `10 ${pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Years" })}`,
                      },
                      {
                        value: 20,
                        label: `20 ${pickLang(lang, { mr: "वर्षे", hi: "वर्ष", en: "Years" })}`,
                      },
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6e6c63] mb-1.5">
                    {pickLang(lang, {
                      mr: "अपेक्षित व्याजदर",
                      hi: "अपेक्षित ब्याज दर",
                      en: "Expected Rate",
                    })}
                  </label>
                  <NovaSelect
                    value={expectedRate}
                    onChange={(val) => setExpectedRate(Number(val))}
                    ariaLabel={pickLang(lang, {
                      mr: "अपेक्षित व्याजदर",
                      hi: "अपेक्षित ब्याज दर",
                      en: "Expected Rate",
                    })}
                    className="bg-[#f7f4ee] border-[#d9d3c8]"
                    options={[
                      {
                        value: 7,
                        label: pickLang(lang, {
                          mr: "7.0% (कृषी कर्ज)",
                          hi: "7.0% (कृषि ऋण)",
                          en: "7.0% (Kisan Loan)",
                        }),
                      },
                      {
                        value: 8.4,
                        label: pickLang(lang, {
                          mr: "8.4% (गृह कर्ज)",
                          hi: "8.4% (गृह ऋण)",
                          en: "8.4% (Home Loan)",
                        }),
                      },
                      {
                        value: 8.7,
                        label: pickLang(lang, {
                          mr: "8.7% (वाहन कर्ज)",
                          hi: "8.7% (वाहन ऋण)",
                          en: "8.7% (Vehicle Loan)",
                        }),
                      },
                      {
                        value: 10.5,
                        label: pickLang(lang, {
                          mr: "10.5% (वैयक्तिक कर्ज)",
                          hi: "10.5% (व्यक्तिगत ऋण)",
                          en: "10.5% (Personal Loan)",
                        }),
                      },
                      {
                        value: 11.2,
                        label: pickLang(lang, {
                          mr: "11.2% (व्यवसाय कर्ज)",
                          hi: "11.2% (व्यापार ऋण)",
                          en: "11.2% (Business Loan)",
                        }),
                      },
                    ]}
                  />
                </div>
              </div>

              <div className="pt-2 text-xs text-[#6e6c63] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#896347] shrink-0" />
                <span>
                  {pickLang(lang, {
                    mr: "पात्रता मानक: उत्पन्नाच्या 50% कमाल EMI मर्यादा नियमानुसार.",
                    hi: "पात्रता मानदंड: RBI मानक 50% FOIR (मासिक आय का 50% अधिकतम EMI) नियम के अनुसार।",
                    en: "Calculation adheres to RBI standard 50% Fixed Obligation to Income Ratio.",
                  })}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 nova-paper-grain bg-[#171715] p-6 sm:p-10 text-white flex flex-col justify-between rounded-b-[28px] lg:rounded-r-[28px] lg:rounded-bl-none">
              <div className="space-y-6">
                <div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={tier.key + lang}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold border mb-4 ${tier.color}`}
                    >
                      {tier.badge}
                    </motion.div>
                  </AnimatePresence>

                  <div className="text-[11px] text-[#bcb8af] uppercase tracking-[0.14em] font-semibold">
                    {pickLang(lang, {
                      mr: "कमाल पात्र कर्ज रक्कम (Max Eligible Loan)",
                      hi: "अधिकतम पात्र ऋण राशि (Max Eligible Loan)",
                      en: "Max Eligible Loan Amount",
                    })}
                  </div>

                  <div className="text-3xl sm:text-4xl font-black text-[#dfc4ad] mt-2">
                    <AnimatedINR value={maxLoanAmount} />
                  </div>

                  <p className="text-xs text-[#bcb8af] mt-2.5 leading-relaxed">
                    {tier.message}
                  </p>
                </div>

                <div className="bg-white/[0.05] rounded-2xl p-4 border border-white/10 space-y-2.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[#bcb8af]">
                      {pickLang(lang, {
                        mr: "कमाल मासिक EMI क्षमता:",
                        hi: "अधिकतम मासिक EMI क्षमता:",
                        en: "Max Allowable EMI:",
                      })}
                    </span>
                    <span className="font-bold text-white">
                      <AnimatedINR value={maxAllowableEmi} /> /{" "}
                      {pickLang(lang, { mr: "महिना", hi: "माह", en: "mo" })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#bcb8af]">
                      {pickLang(lang, {
                        mr: "कालावधी:",
                        hi: "चयनित अवधि:",
                        en: "Selected Tenure:",
                      })}
                    </span>
                    <span className="font-bold text-white tabular-nums">
                      {tenureYears}{" "}
                      {pickLang(lang, {
                        mr: "वर्षे",
                        hi: "वर्ष",
                        en: "Years",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#bcb8af]">
                      {pickLang(lang, {
                        mr: "लागू व्याजदर:",
                        hi: "लागू ब्याज दर:",
                        en: "Applied Rate:",
                      })}
                    </span>
                    <span className="font-bold text-[#dfc4ad] tabular-nums">
                      {expectedRate}% p.a.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <RollButton
                  onClick={() => openApplyModal("personal")}
                  className="w-full py-3.5 px-5 bg-[#dfc4ad] hover:bg-[#ead3be] text-[#171715] text-sm font-extrabold"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  {pickLang(lang, {
                    mr: "या रकमेसाठी थेट अर्ज करा",
                    hi: "इस राशि के लिए तुरंत आवेदन करें",
                    en: "Apply for this Amount",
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
