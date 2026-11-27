import { CheckCircle2, Quote, Star } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  Reveal,
  SpotlightCard,
  StaggerCard,
  StaggerGrid,
} from "./motion/MotionPrimitives.jsx";

export function TestimonialsSection() {
  const { lang, testimonials } = useLoan();

  return (
    <section className="py-20 lg:py-24 bg-[#fbfaf7] relative">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-16">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "ग्राहकांचे अनुभव",
                hi: "ग्राहकों के अनुभव",
                en: "Customer Stories",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "आमच्या समाधानी ग्राहकांचे मनोगत",
              hi: "हमारे संतुष्ट ग्राहकों की जुबानी",
              en: "Hear From Our Valued Customers",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "महाराष्ट्रातील हजारो व्यापारी, शेतकरी आणि नोकरदारांनी महालोनवर दाखवला विश्वास.",
              hi: "महाराष्ट्र भर के हजारों व्यापारियों, किसानों और नौकरीपेशा लोगों ने महालोन पर भरोसा जताया है।",
              en: "Discover how MahaLoan has empowered families, farmers, and entrepreneurs across Maharashtra.",
            })}
          </p>
        </Reveal>

        <StaggerGrid className="grid md:grid-cols-3 gap-7">
          {testimonials.map((item, index) => (
            <StaggerCard key={index} index={index} className="flex">
              <SpotlightCard className="group bg-[#fffdfa] rounded-[24px] p-7 border border-[#e0dcd5] flex flex-col justify-between w-full">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating || 5 }).map(
                        (_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-[#ae886b] text-[#ae886b]"
                          />
                        ),
                      )}
                    </div>
                    <Quote className="w-7 h-7 text-[#e5ddd2] group-hover:text-[#ae886b]/50 transition-colors duration-300" />
                  </div>
                  <p className="text-sm text-[#32322e] leading-[1.8] mb-7">
                    "
                    {pickLang(lang, {
                      mr: item.commentMr,
                      hi: item.commentHi || item.commentEn,
                      en: item.commentEn,
                    })}
                    "
                  </p>
                </div>

                <div className="pt-4 border-t border-[#ede7dc] flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#171715] flex items-center gap-1.5">
                      <span>{item.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#896347] inline shrink-0" />
                    </h4>
                    <p className="text-xs text-[#6e6c63] mt-0.5">{item.city}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#896347] bg-[#f4ece2] px-3 py-1 rounded-full border border-[#e3d3c2] shrink-0">
                    {pickLang(lang, {
                      mr: item.loan,
                      hi: item.loanHi || item.loan,
                      en: item.loanEn || item.loan,
                    })}
                  </span>
                </div>
              </SpotlightCard>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
