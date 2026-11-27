import {
  Clock,
  Coins,
  FileCheck2,
  Headphones,
  Lock,
  Percent,
} from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import {
  Reveal,
  SpotlightCard,
  StaggerCard,
  StaggerGrid,
} from "./motion/MotionPrimitives.jsx";

const BENEFITS = [
  {
    icon: Clock,
    titleMr: "24 तासांत जलद वितरण",
    titleHi: "24 घंटे में त्वरित वितरण",
    titleEn: "24-Hour Express Disbursal",
    descMr:
      "कागदपत्रे तपासणीनंतर थेट तुमच्या बँक खात्यात आरटीजीएस किंवा एनईएफटी द्वारे रक्कम जमा केली जाते.",
    descHi:
      "दस्तावेजों के सत्यापन के तुरंत बाद RTGS या NEFT के माध्यम से सीधे आपके बैंक खाते में राशि भेजी जाती है।",
    descEn:
      "Instant disbursal to your bank account via RTGS/NEFT right after verification.",
  },
  {
    icon: Percent,
    titleMr: "सर्वात कमी पारदर्शक व्याजदर",
    titleHi: "सबसे कम और पारदर्शी ब्याज दरें",
    titleEn: "Lowest Transparent Rates",
    descMr:
      "8.4% पासून सुरू होणारे व्याजदर. कोणतेही छुपे शुल्क (Hidden Charges) किंवा अनपेक्षित फी नाही.",
    descHi:
      "8.4% वार्षिक से शुरू होने वाली ब्याज दरें। कोई छिपा शुल्क (Hidden Charges) या अनावश्यक शर्तें नहीं।",
    descEn:
      "Interest rates starting from 8.4% p.a. Zero hidden processing traps or fine print.",
  },
  {
    icon: FileCheck2,
    titleMr: "100% डिजिटल व पेपरलेस",
    titleHi: "100% डिजिटल और पेपरलेस",
    titleEn: "100% Digital & Paperless",
    descMr:
      "कोणत्याही कागदपत्रांची झेरॉक्स जमा करण्याची गरज नाही. थेट मोबाईलवरून स्कॅन जोडा.",
    descHi:
      "किसी भी दस्तावेज की फोटोकॉपी जमा करने की जरूरत नहीं। सीधे मोबाइल से ऑनलाइन आवेदन करें।",
    descEn:
      "Completely online document uploading. No physical branch queues required.",
  },
  {
    icon: Coins,
    titleMr: "शून्य प्री-पेमेंट दंड",
    titleHi: "शून्य पूर्व-भुगतान शुल्क",
    titleEn: "Zero Foreclosure Penalty",
    descMr:
      "हातात पैसे आल्यावर कधीही कर्जाची वेळेपूर्वी परतफेड करा, कोणताही दंड आकारला जात नाही.",
    descHi:
      "सुविधा अनुसार कभी भी समय से पहले ऋण चुकाएं, कोई भारी फोरक्लोजर दंड नहीं लिया जाता।",
    descEn:
      "Prepay or foreclose your loan without exorbitant foreclosure penalty charges.",
  },
  {
    icon: Lock,
    titleMr: "256-Bit बँक-ग्रेड सुरक्षा",
    titleHi: "256-Bit बैंक-स्तरीय सुरक्षा",
    titleEn: "256-Bit Bank-Grade Security",
    descMr:
      "तुमची वैयक्तिक माहिती आणि कागदपत्रे कडक डेटा गोपनीयता व आरबीआय नियमांनुसार सुरक्षित ठेवली जातात.",
    descHi:
      "आपकी व्यक्तिगत जानकारी और KYC दस्तावेज उच्च-स्तरीय एन्क्रिप्शन और RBI मानकों के तहत सुरक्षित रहते हैं।",
    descEn:
      "Your identity and KYC documents are protected with high-grade banking encryption.",
  },
  {
    icon: Headphones,
    titleMr: "मराठी व इंग्रजीत 24x7 ग्राहक सेवा",
    titleHi: "मराठी, हिंदी और अंग्रेजी में 24x7 सहायता",
    titleEn: "Dedicated Marathi, Hindi & English Support",
    descMr:
      "आमचे अनुभवी कर्ज अधिकारी तुम्हाला कर्जाच्या प्रत्येक टप्प्यावर फोन आणि व्हॉट्सॲपवर मार्गदर्शन करतात.",
    descHi:
      "हमारे अनुभवी ऋण सलाहकार हर कदम पर फोन और व्हाट्सएप के जरिए आपकी अपनी भाषा में मदद करते हैं।",
    descEn:
      "Friendly customer representatives assist you promptly in your preferred language.",
  },
];

export function BenefitsSection() {
  const { lang } = useLoan();

  return (
    <section className="py-20 lg:py-24 bg-[#f3efe7] border-y border-[#e2dcd2] relative">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-16">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "विश्वासार्हता आणि गुणवत्ता",
                hi: "विश्वसनीयता और गुणवत्ता",
                en: "Why Choose MahaLoan",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "लाखो ग्राहकांचा विश्वास का आहे?",
              hi: "50,000+ ग्राहक हम पर भरोसा क्यों करते हैं?",
              en: "Why Over 50,000+ Borrowers Trust Us",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "आम्ही केवळ कर्ज देत नाही, तर तुमच्या प्रत्येक आर्थिक स्वप्नाला सुरक्षित आणि विश्वासू साथ देतो.",
              hi: "हम केवल ऋण नहीं देते, बल्कि आपकी हर आर्थिक जरूरत और प्रगति में एक पारदर्शी साझेदार हैं।",
              en: "More than just finance — we are your transparent, trusted partner in financial growth.",
            })}
          </p>
        </Reveal>

        <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {BENEFITS.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <StaggerCard key={index} index={index} className="flex">
                <SpotlightCard className="group bg-[#fffdfa] rounded-[24px] p-6 sm:p-8 border border-[#e0dcd5] flex flex-col w-full">
                  <div className="w-12 h-12 rounded-full bg-[#efe5da] text-[#896347] border border-[#e3d3c3] flex items-center justify-center mb-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:rotate-6">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#171715] mb-2.5 min-h-[28px] group-hover:text-[#896347] transition-colors">
                    {pickLang(lang, {
                      mr: benefit.titleMr,
                      hi: benefit.titleHi,
                      en: benefit.titleEn,
                    })}
                  </h3>
                  <p className="text-[13px] text-[#6e6c63] leading-[1.75]">
                    {pickLang(lang, {
                      mr: benefit.descMr,
                      hi: benefit.descHi,
                      en: benefit.descEn,
                    })}
                  </p>
                </SpotlightCard>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
