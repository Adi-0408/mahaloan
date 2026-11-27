import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Car,
  Check,
  Coins,
  Home,
  UserCheck,
  Wheat,
} from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  EDITORIAL_EASE,
  Reveal,
  RollButton,
  SpotlightCard,
  StaggerCard,
} from "./motion/MotionPrimitives.jsx";

const PRODUCT_ICONS = {
  UserCheck,
  Home,
  Briefcase,
  Wheat,
  Coins,
  Car,
};

export function LoanProductsSection() {
  const { lang, loanProducts, openApplyModal } = useLoan();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleProducts =
    selectedCategory === "all"
      ? loanProducts
      : loanProducts.filter((product) => product.id === selectedCategory);

  const filterTabs = [
    {
      id: "all",
      label: pickLang(lang, {
        mr: "सर्व योजना",
        hi: "सभी योजनाएं",
        en: "All Loans",
      }),
    },
    ...loanProducts.map((p) => ({
      id: p.id,
      label: pickLang(lang, {
        mr: p.nameMr,
        hi: p.nameHi || p.nameEn,
        en: p.nameEn,
      }),
    })),
  ];

  return (
    <section
      id="loans"
      className="py-20 lg:py-24 bg-[#f3efe7] border-y border-[#e2dcd2] relative"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-12">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "आमची कर्ज उत्पादने",
                hi: "हमारी ऋण योजनाएं",
                en: "Tailored Loan Solutions",
              })}
            </span>
          </div>

          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "तुमच्या प्रत्येक गरजेसाठी योग्य कर्ज योजना",
              hi: "आपकी हर जरूरत के लिए सही ऋण योजना",
              en: "Find the Right Loan for Every Financial Need",
            })}
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "पारदर्शक व्याजदर, कोणतेही छुपे शुल्क नाही आणि सुलभ मासिक हप्ते. तुमची योग्य योजना निवडा आणि आजच अर्ज करा.",
              hi: "पारदर्शी ब्याज दरें, कोई छिपा शुल्क नहीं और आसान मासिक किस्तें। अपनी उपयुक्त योजना चुनें और आज ही आवेदन करें।",
              en: "Transparent rates, no hidden charges, and flexible repayment terms. Choose your ideal plan and apply in minutes.",
            })}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {filterTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[#4b4b45] bg-[#fffdfa] border border-[#e0dcd5] hover:border-[#ae886b] hover:text-[#171715]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="loan-filter-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#171715]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, index) => {
              const IconComponent = PRODUCT_ICONS[product.icon] || UserCheck;
              const features = pickLang(lang, {
                mr: product.featuresMr,
                hi: product.featuresHi || product.featuresEn,
                en: product.featuresEn,
              });

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                  className="flex"
                >
                  <StaggerCard index={index} className="flex w-full">
                    <SpotlightCard className="group bg-[#fffdfa] rounded-[24px] border border-[#e0dcd5] flex flex-col w-full">
                      <div className="p-6 sm:p-7 flex-1 flex flex-col">
                        <div className="flex items-center justify-between gap-3 min-h-[48px] mb-5">
                          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#efe5da] text-[#896347] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-6">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-semibold text-right text-[#896347] max-w-[210px] leading-snug">
                            {pickLang(lang, {
                              mr: product.tagMr,
                              hi: product.tagHi || product.tagEn,
                              en: product.tagEn,
                            })}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-[#171715] group-hover:text-[#896347] transition-colors min-h-[28px]">
                          {pickLang(lang, {
                            mr: product.nameMr,
                            hi: product.nameHi || product.nameEn,
                            en: product.nameEn,
                          })}
                        </h3>

                        <p className="text-[13px] text-[#6e6c63] mt-2 leading-[1.7] min-h-[44px] sm:min-h-[48px] lg:min-h-[68px] xl:min-h-[48px]">
                          {pickLang(lang, {
                            mr: product.descMr,
                            hi: product.descHi || product.descEn,
                            en: product.descEn,
                          })}
                        </p>

                        <div className="grid grid-cols-2 gap-3 my-5 p-3.5 rounded-2xl bg-[#f4f0e9] border border-[#e7dfd3]">
                          <div>
                            <div className="text-[11px] text-[#6e6c63] font-medium">
                              {pickLang(lang, {
                                mr: "व्याजदर (Interest)",
                                hi: "ब्याज दर (Interest)",
                                en: "Interest Rate",
                              })}
                            </div>
                            <div className="text-lg font-black text-[#896347] tabular-nums mt-0.5">
                              {product.rate}{" "}
                              <span className="text-xs font-medium text-[#6e6c63]">
                                p.a.
                              </span>
                            </div>
                          </div>
                          <div className="border-l border-[#dcd4c7] pl-3">
                            <div className="text-[11px] text-[#6e6c63] font-medium">
                              {pickLang(lang, {
                                mr: "कमाल मर्यादा",
                                hi: "अधिकतम सीमा",
                                en: "Max Amount",
                              })}
                            </div>
                            <div className="text-lg font-black text-[#171715] tabular-nums mt-0.5">
                              {product.maxAmount}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 flex-1">
                          <div className="text-[10px] uppercase font-bold text-[#896347] tracking-widest">
                            {pickLang(lang, {
                              mr: "प्रमुख वैशिष्ट्ये:",
                              hi: "प्रमुख विशेषताएं:",
                              en: "Key Features:",
                            })}
                          </div>
                          {features.map((feature, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-xs text-[#4b4b45]"
                            >
                              <Check className="w-4 h-4 text-[#ae886b] shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto pt-6 space-y-5">
                          <div className="text-xs bg-[#f7f4ee] p-3.5 rounded-xl border border-[#eae3d7] text-[#4b4b45] space-y-1.5 min-h-[80px] flex flex-col justify-center">
                            <div>
                              <strong className="text-[#171715]">
                                {pickLang(lang, {
                                  mr: "कालावधी:",
                                  hi: "अवधि:",
                                  en: "Tenure:",
                                })}
                              </strong>{" "}
                              {pickLang(lang, {
                                mr: product.tenure,
                                hi: product.tenureHi || product.tenureEn,
                                en: product.tenureEn,
                              })}
                            </div>
                            <div>
                              <strong className="text-[#171715]">
                                {pickLang(lang, {
                                  mr: "पात्रता:",
                                  hi: "पात्रता:",
                                  en: "Eligibility:",
                                })}
                              </strong>{" "}
                              {pickLang(lang, {
                                mr: product.eligibleMr,
                                hi: product.eligibleHi || product.eligibleEn,
                                en: product.eligibleEn,
                              })}
                            </div>
                          </div>

                          <RollButton
                            onClick={() => openApplyModal(product.id)}
                            className="w-full py-3.5 px-5 bg-[#171715] hover:bg-[#896347] text-white text-sm"
                            icon={
                              <ArrowRight className="w-4 h-4 text-[#dfc4ad]" />
                            }
                          >
                            {pickLang(lang, {
                              mr: "या कर्जासाठी अर्ज करा",
                              hi: "इस ऋण के लिए आवेदन करें",
                              en: "Apply For This Loan",
                            })}
                          </RollButton>
                        </div>
                      </div>
                    </SpotlightCard>
                  </StaggerCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
