import {
  ArrowRight,
  Banknote,
  CircleCheckBig,
  FilePen,
  ShieldCheck,
} from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  Reveal,
  RollButton,
  ScrollFocusFrame,
  SpotlightCard,
  StaggerCard,
  StaggerGrid,
} from "./motion/MotionPrimitives.jsx";

const PROCESS_STEPS = [
  {
    num: "01",
    titleMr: "ऑनलाइन अर्ज भरा",
    titleHi: "ऑनलाइन आवेदन भरें",
    titleEn: "Fill Online Application",
    descMr:
      "केवळ 2 मिनिटांत तुमची प्राथमिक माहिती, पॅन, आधार आणि आवश्यक रक्कम प्रविष्ट करा.",
    descHi:
      "केवल 2 मिनट में अपनी बुनियादी जानकारी, पैन, आधार और आवश्यक ऋण राशि दर्ज करें।",
    descEn:
      "Enter your basic contact details, PAN, Aadhaar and required loan amount in 2 mins.",
    icon: FilePen,
    badgeMr: "2 मिनिटे",
    badgeHi: "2 मिनट",
    badgeEn: "2 Minutes",
  },
  {
    num: "02",
    titleMr: "डिजिटल दस्तऐवज पडताळणी",
    titleHi: "डिजिटल KYC सत्यापन",
    titleEn: "Digital KYC Verification",
    descMr:
      "कागदपत्रे अपलोड करा. आमची आधुनिक सुरक्षित सिस्टीम त्वरित सिबिल आणि उत्पन्न तपासणी करते.",
    descHi:
      "दस्तावेज अपलोड करें। हमारा सुरक्षित सिस्टम तुरंत CIBIL और आय की जांच करता है।",
    descEn:
      "Upload clear scans. Our automated secure system validates credit and documents.",
    icon: ShieldCheck,
    badgeMr: "100% पेपरलेस",
    badgeHi: "100% पेपरलेस",
    badgeEn: "100% Digital",
  },
  {
    num: "03",
    titleMr: "त्वरित कर्ज मंजुरी",
    titleHi: "तुरंत ऋण स्वीकृति",
    titleEn: "Instant Loan Sanction",
    descMr:
      "पात्रतेनुसार सर्वोत्तम व्याजदराचे मंजुरी पत्र (Sanction Letter) आणि हप्त्याचे वेळापत्रक जारी होते.",
    descHi:
      "पात्रता के अनुसार सबसे कम ब्याज दर का स्वीकृति पत्र (Sanction Letter) और EMI शेड्यूल जारी होता है।",
    descEn:
      "Sanction letter issued with lowest interest rate and optimal EMI plan.",
    icon: CircleCheckBig,
    badgeMr: "झटपट मंजुरी",
    badgeHi: "त्वरित स्वीकृति",
    badgeEn: "Quick Sanction",
  },
  {
    num: "04",
    titleMr: "थेट बँक खात्यात रक्कम",
    titleHi: "सीधे बैंक खाते में राशि",
    titleEn: "Disbursal to Bank",
    descMr:
      "मंजूर रक्कम अवघ्या 24 तासांच्या आत थेट तुमच्या बँक खात्यात सुरक्षितपणे वर्ग केली जाते.",
    descHi:
      "स्वीकृत ऋण राशि मात्र 24 घंटे के भीतर सीधे आपके सत्यापित बैंक खाते में भेज दी जाती है।",
    descEn:
      "Approved loan funds credited directly into your verified bank account in 24 hours.",
    icon: Banknote,
    badgeMr: "24 तासांत",
    badgeHi: "24 घंटे में",
    badgeEn: "In 24 Hours",
  },
];

export function ProcessSection() {
  const { lang, openApplyModal } = useLoan();

  return (
    <section id="process" className="py-20 lg:py-24 bg-[#fbfaf7] relative">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-16">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "सुलभ 4-पायरी प्रक्रिया",
                hi: "आसान 4-चरणीय प्रक्रिया",
                en: "Easy 4-Step Process",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "कर्ज मिळवण्याची अत्यंत सोपी पद्धत",
              hi: "ऋण प्राप्त करने की बेहद सरल प्रक्रिया",
              en: "How It Works — Simple, Fast & Transparent",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "बँकांच्या पायऱ्या झिजवण्याची गरज नाही. घरात बसून मोबाईलवरून अर्ज करा आणि थेट खात्यात पैसे मिळवा.",
              hi: "बैंकों की लंबी कतारों की कोई जरूरत नहीं। घर बैठे मोबाइल से आवेदन करें और सीधे खाते में पैसे पाएं।",
              en: "No lengthy bank queues or bureaucratic hassles. Apply from home and get money in your account.",
            })}
          </p>
        </Reveal>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-14 left-12 right-12 h-px border-t border-dashed border-[#d8d0c3] pointer-events-none"
            aria-hidden="true"
          />

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 relative">
            {PROCESS_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <StaggerCard key={step.num} index={index} className="flex">
                  <SpotlightCard className="group bg-[#fffdfa] rounded-[24px] p-6 sm:p-7 border border-[#e0dcd5] flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-3xl font-black text-[#e2dad0] group-hover:text-[#ae886b] font-mono transition-colors duration-300">
                          {step.num}
                        </span>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#f4f0e9] border border-[#e3ddd2] text-[#4b4b45]">
                          {pickLang(lang, {
                            mr: step.badgeMr,
                            hi: step.badgeHi,
                            en: step.badgeEn,
                          })}
                        </span>
                      </div>

                      <div className="w-13 h-13 rounded-2xl bg-[#171715] text-[#dfc4ad] flex items-center justify-center mb-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3">
                        <StepIcon className="w-6 h-6" />
                      </div>

                      <h3 className="text-lg font-bold text-[#171715] mb-2 min-h-[28px] group-hover:text-[#896347] transition-colors">
                        {pickLang(lang, {
                          mr: step.titleMr,
                          hi: step.titleHi,
                          en: step.titleEn,
                        })}
                      </h3>

                      <p className="text-[13px] text-[#6e6c63] leading-[1.7]">
                        {pickLang(lang, {
                          mr: step.descMr,
                          hi: step.descHi,
                          en: step.descEn,
                        })}
                      </p>
                    </div>

                    <div className="pt-5 mt-6 border-t border-[#ede7dc] flex items-center gap-1.5 text-xs font-bold text-[#896347]">
                      <span>
                        {pickLang(lang, {
                          mr: `पायरी ${step.num}`,
                          hi: `चरण ${step.num}`,
                          en: `Step ${step.num}`,
                        })}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </SpotlightCard>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>

        <ScrollFocusFrame className="mt-12" yRange={22} minScale={0.975}>
          <div className="nova-paper-grain bg-[#e9e1d6] border border-[#dcd2c3] rounded-[26px] p-6 sm:p-9 lg:p-10 text-[#171715] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <h4 className="text-xl sm:text-2xl font-black text-[#171715] tracking-tight">
                {pickLang(lang, {
                  mr: "आजच अर्ज करा आणि विशेष सवलत मिळवा!",
                  hi: "आज ही आवेदन करें और कम ब्याज दर का लाभ पाएं!",
                  en: "Ready to Get Started with Low Interest?",
                })}
              </h4>
              <p className="text-xs sm:text-sm text-[#4b4b45]">
                {pickLang(lang, {
                  mr: "केवळ आधार आणि पॅन कार्डावर झटपट कर्ज मंजुरी मिळवण्यासाठी आत्ताच फॉर्म भरा.",
                  hi: "केवल आधार और पैन कार्ड के साथ 24 घंटे में स्वीकृति पाने के लिए अभी फॉर्म भरें।",
                  en: "Apply now with your basic KYC documents and receive approval in 24 hours.",
                })}
              </p>
            </div>

            <RollButton
              onClick={() => openApplyModal("personal")}
              className="px-8 py-4 bg-[#171715] hover:bg-[#2a2924] text-white text-sm shrink-0"
              icon={<ArrowRight className="w-4 h-4 text-[#dfc4ad]" />}
            >
              {pickLang(lang, {
                mr: "ऑनलाइन अर्ज सुरू करा",
                hi: "ऑनलाइन आवेदन शुरू करें",
                en: "Start Application Now",
              })}
            </RollButton>
          </div>
        </ScrollFocusFrame>
      </div>
    </section>
  );
}
