import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Building2, Heart, PhoneCall, ShieldCheck } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";

export function Footer() {
  const { lang, openApplyModal, siteSettings } = useLoan();
  const helpline = siteSettings?.helplinePhone || "+91 80100 61527";

  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    mass: 0.45,
  });
  const footerY = useTransform(smoothProgress, [0, 1], [38, 0]);
  const footerScale = useTransform(smoothProgress, [0, 1], [0.985, 1]);

  return (
    <div ref={footerRef} className="overflow-hidden">
      <motion.footer
        style={{ y: footerY, scale: footerScale }}
        className="nova-paper-grain relative z-30 bg-[#171715] text-[#bcb8af] text-xs rounded-t-[28px] sm:rounded-t-[36px] mt-4 border-t border-white/10"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2a2824] border border-white/10 flex items-center justify-center text-[#dfc4ad]">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-2xl font-black tracking-tight text-white">
                  महा<span className="text-[#dfc4ad]">लोन</span>
                </span>
              </div>

              <p className="text-xs text-[#bcb8af] leading-[1.8] pr-6">
                {pickLang(lang, {
                  mr: "महालोन फायनान्स ही महाराष्ट्रातील नागरिकांना पारदर्शक, जलद आणि विश्वासू कर्ज पुरवठा करणारी अग्रगण्य वित्तीय संस्था आहे. आम्ही आरबीआय नोंदणीकृत एनबीएफसी आणि बँकांसोबत भागीदारीत काम करतो.",
                  hi: "महालोन फाइनेंस नागरिकों को पारदर्शी, त्वरित और विश्वसनीय ऋण सेवाएं प्रदान करने वाला अग्रणी वित्तीय मंच है। हम RBI-पंजीकृत NBFCs और बैंकों के साथ साझेदारी में काम करते हैं।",
                  en: "MahaLoan Finance is a premier financial platform offering instant, transparent loans across Maharashtra in partnership with RBI-regulated NBFCs and banking institutions.",
                })}
              </p>

              <div className="flex items-center gap-2 text-[#e8e3db] text-[11px]">
                <ShieldCheck className="w-4 h-4 text-[#dfc4ad] shrink-0" />
                <span>
                  {pickLang(lang, {
                    mr: "आरबीआय नियमांनुसार 100% सुरक्षित वित्तीय सेवा",
                    hi: "RBI दिशानिर्देशों के अनुरूप 100% सुरक्षित वित्तीय सेवाएं",
                    en: "100% Compliant with RBI Consumer Lending Guidelines",
                  })}
                </span>
              </div>

              <div className="pt-1 text-xs text-[#e8e3db] flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-[#dfc4ad]" />
                <span>
                  {pickLang(lang, {
                    mr: "हेल्पलाईन नंबर:",
                    hi: "हेल्पलाइन नंबर:",
                    en: "Helpline:",
                  })}
                </span>
                <a
                  href={`tel:${helpline.replace(/\D/g, "")}`}
                  className="text-[#dfc4ad] font-extrabold hover:underline tabular-nums"
                >
                  {helpline}
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">
                {pickLang(lang, {
                  mr: "कर्ज योजना",
                  hi: "ऋण योजनाएं",
                  en: "Loan Schemes",
                })}
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#loans"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "वैयक्तिक कर्ज (Personal Loan)",
                      hi: "व्यक्तिगत ऋण (Personal Loan)",
                      en: "Personal Loan",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#loans"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "गृह कर्ज (Home Loan)",
                      hi: "गृह ऋण (Home Loan)",
                      en: "Home Loan",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#loans"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "व्यवसाय कर्ज (Business Loan)",
                      hi: "व्यापार ऋण (Business Loan)",
                      en: "Business Loan",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#loans"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "कृषी कर्ज (Kisan Loan)",
                      hi: "कृषि ऋण (Kisan Loan)",
                      en: "Agriculture / Kisan Loan",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#loans"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "सुवर्ण कर्ज (Gold Loan)",
                      hi: "स्वर्ण ऋण (Gold Loan)",
                      en: "Gold Loan",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#loans"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "वाहन कर्ज (Vehicle Loan)",
                      hi: "वाहन ऋण (Vehicle Loan)",
                      en: "Vehicle Loan",
                    })}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">
                {pickLang(lang, {
                  mr: "कॅल्क्युलेटर आणि टूल्स",
                  hi: "कैलकुलेटर और टूल्स",
                  en: "Calculators & Tools",
                })}
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#calculator"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "EMI कॅल्क्युलेटर",
                      hi: "EMI कैलकुलेटर",
                      en: "EMI Calculator",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#eligibility"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "कर्ज पात्रता तपासणी",
                      hi: "ऋण पात्रता जांच",
                      en: "Eligibility Checker",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "कर्ज प्रक्रिया मार्गदर्शक",
                      hi: "ऋण प्रक्रिया मार्गदर्शिका",
                      en: "Loan Process Guide",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "सिबिल स्कोअर माहिती",
                      hi: "CIBIL स्कोर जानकारी",
                      en: "CIBIL Information",
                    })}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openApplyModal("personal")}
                    className="text-[#dfc4ad] font-bold hover:underline cursor-pointer"
                  >
                    {pickLang(lang, {
                      mr: "ऑनलाइन अर्ज करा",
                      hi: "ऑनलाइन आवेदन करें",
                      en: "Apply Online",
                    })}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">
                {pickLang(lang, {
                  mr: "धोरणे आणि अटी",
                  hi: "नीतियां और शर्तें",
                  en: "Policies & Terms",
                })}
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "गोपनीयता धोरण (Privacy)",
                      hi: "गोपनीयता नीति (Privacy)",
                      en: "Privacy Policy",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "अटी व शर्ती (Terms)",
                      hi: "नियम और शर्तें (Terms)",
                      en: "Terms & Conditions",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "व्याजदर धोरण",
                      hi: "ब्याज दर नीति",
                      en: "Interest Policy",
                    })}
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-[#dfc4ad] transition-colors"
                  >
                    {pickLang(lang, {
                      mr: "आरबीआय मार्गदर्शक तत्त्वे",
                      hi: "RBI दिशानिर्देश",
                      en: "RBI Guidelines",
                    })}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-[11px] text-[#9c988e] space-y-2">
            <p className="leading-[1.75]">
              {pickLang(lang, {
                mr: "*अस्वीकरण: महालोन फायनान्स ही ग्राहकांना मान्यताप्राप्त बँका आणि आरबीआय नोंदणीकृत एनबीएफसीशी जोडणारी सुविधा पुरवते. अंतिम कर्ज मंजुरी, व्याजदर आणि अटी अर्जदाराच्या सिबिल स्कोअर, उत्पन्न आणि कागदपत्रांच्या पडताळणीवर अवलंबून असतात.",
                hi: "*अस्वीकरण: महालोन फाइनेंस ग्राहकों को मान्यता प्राप्त बैंकों और RBI-पंजीकृत NBFCs से जोड़ने की सुविधा प्रदान करता है। अंतिम ऋण स्वीकृति, ब्याज दर और शर्तें आवेदक के CIBIL स्कोर, आय और दस्तावेज़ सत्यापन पर निर्भर करती हैं।",
                en: "*Disclaimer: MahaLoan Finance connects borrowers with RBI-regulated NBFCs and lending banking institutions. Final sanction, interest rates, and loan terms depend on applicant credit score, income verification, and partner lender policy.",
              })}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-[#bcb8af]">
              <span>
                © {new Date().getFullYear()} MahaLoan Finance Private Limited.
                All Rights Reserved.
              </span>
              <div className="flex items-center gap-1.5">
                <span>Made with</span>
                <Heart className="w-3.5 h-3.5 text-[#dfc4ad] fill-[#dfc4ad]" />
                <span>in Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
