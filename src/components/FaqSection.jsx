import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerCard,
} from "./motion/MotionPrimitives.jsx";

export function FaqSection() {
  const { lang, faqs } = useLoan();
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faqs"
      className="py-20 lg:py-24 bg-[#f3efe7] border-y border-[#e2dcd2] relative"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-14">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "नेहमी विचारले जाणारे प्रश्न",
                hi: "अक्सर पूछे जाने वाले प्रश्न",
                en: "Frequently Asked Questions",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "काही शंका आहेत? उत्तरे येथे मिळतील",
              hi: "कोई सवाल है? सभी उत्तर यहां पाएं",
              en: "Got Questions? We Have Got Answers",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "कर्ज प्रक्रिया, पात्रता आणि व्याजदराबाबत सामान्य प्रश्नांची स्पष्ट उत्तरे.",
              hi: "ऋण प्रक्रिया, पात्रता और ब्याज दर से जुड़े सामान्य प्रश्नों के स्पष्ट उत्तर।",
              en: "Clear and transparent answers to questions regarding sanctioning and eligibility.",
            })}
          </p>
        </Reveal>

        <div className="max-w-[1280px] mx-auto space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <StaggerCard key={index} index={index} distance={22}>
                <div
                  className={`border rounded-2xl overflow-hidden transition-colors duration-300 bg-[#fffdfa] ${
                    isOpen
                      ? "border-[#c4ab93] shadow-[0_14px_34px_-22px_rgba(23,23,21,0.14)]"
                      : "border-[#e0dcd5] hover:border-[#cfc4b4]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                    className="w-full px-4 py-4 sm:px-6 sm:py-5.5 text-left flex items-center justify-between gap-3 sm:gap-4 hover:bg-[#faf7f1] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#171715]">
                      {pickLang(lang, {
                        mr: faq.qMr,
                        hi: faq.qHi || faq.qEn,
                        en: faq.qEn,
                      })}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#171715] text-[#dfc4ad]"
                          : "bg-[#f2ede4] text-[#6e6c63]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-3 text-sm text-[#4b4b45] leading-[1.8] border-t border-[#efe9df] bg-[#faf7f2]">
                          {pickLang(lang, {
                            mr: faq.aMr,
                            hi: faq.aHi || faq.aEn,
                            en: faq.aEn,
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
