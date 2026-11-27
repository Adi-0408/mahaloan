import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { pickLang } from "../utils/i18n.js";
import { buildInquiryWhatsAppUrl, openExternalUrl } from "../utils/whatsapp.js";
import {
  Reveal,
  RollButton,
  ScrollFocusFrame,
} from "./motion/MotionPrimitives.jsx";
import { NovaSelect } from "./NovaSelect.jsx";

const REGIONAL_CENTERS = [
  { mr: "मुंबई (BKC)", hi: "मुंबई (BKC)", en: "Mumbai (BKC)" },
  {
    mr: "छत्रपती संभाजीनगर",
    hi: "छत्रपति संभाजीनगर",
    en: "Chhatrapati Sambhajinagar",
  },
  { mr: "नाशिक", hi: "नासिक", en: "Nashik" },
  { mr: "नागपूर", hi: "नागपुर", en: "Nagpur" },
  { mr: "कोल्हापूर", hi: "कोल्हापुर", en: "Kolhapur" },
  { mr: "सोलापूर", hi: "सोलापुर", en: "Solapur" },
];

export function ContactSection() {
  const { lang, showToast, siteSettings } = useLoan();
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    loanType: "personal",
    message: "",
  });

  const officeAddress = pickLang(lang, {
    mr:
      siteSettings?.officeAddressMr ||
      "महालोन टॉवर, 4था मजला, शिवाजीनगर, एफसी रोड जवळ, पुणे - 411005",
    hi:
      siteSettings?.officeAddressHi ||
      "महालोन टॉवर, चौथी मंजिल, शिवाजीनगर, एफसी रोड के पास, पुणे - 411005",
    en:
      siteSettings?.officeAddressEn ||
      "MahaLoan Tower, 4th Floor, Shivajinagar, Near FC Road, Pune - 411005",
  });
  const officeTimings = pickLang(lang, {
    mr:
      siteSettings?.officeTimingsMr || "सोमवार ते शनिवार: स. 9:30 ते सायं 7:00",
    hi:
      siteSettings?.officeTimingsHi ||
      "सोमवार से शनिवार: सुबह 9:30 से शाम 7:00 बजे तक",
    en:
      siteSettings?.officeTimingsEn || "Monday to Saturday: 9:30 AM to 7:00 PM",
  });
  const helpline = siteSettings?.helplinePhone || "+91 80100 61527";
  const email = siteSettings?.officialEmail || "support@mahaloan.com";

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name || !formState.phone) return;
    setSubmitted(true);

    const whatsappUrl = buildInquiryWhatsAppUrl(
      formState,
      lang,
      siteSettings?.whatsappNumber,
    );
    openExternalUrl(whatsappUrl);

    showToast(
      pickLang(lang, {
        mr: "धन्यवाद! तुमचा संदेश व्हॉट्सॲपवर पाठवला जात आहे.",
        hi: "धन्यवाद! आपका संदेश व्हाट्सएप पर भेजा जा रहा है।",
        en: "Thank you! Your inquiry is being sent via WhatsApp.",
      }),
    );

    setTimeout(() => {
      setSubmitted(false);
      setFormState({
        name: "",
        phone: "",
        loanType: "personal",
        message: "",
      });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#fbfaf7] relative">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20">
        <Reveal className="text-center max-w-[780px] mx-auto mb-16">
          <div className="nova-eyebrow mb-4">
            <span>
              {pickLang(lang, {
                mr: "मदत व संपर्क",
                hi: "सहायता एवं संपर्क",
                en: "Contact Us",
              })}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#171715] leading-[1.15] tracking-tight">
            {pickLang(lang, {
              mr: "आमच्याशी संपर्क साधा",
              hi: "हमारे ऋण विशेषज्ञों से संपर्क करें",
              en: "Get in Touch with Our Loan Specialists",
            })}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6e6c63] leading-[1.75]">
            {pickLang(lang, {
              mr: "कर्ज सल्लागार विनामूल्य मार्गदर्शन करण्यासाठी नेहमी उपलब्ध आहेत. खालील फॉर्म भरा किंवा थेट कॉल करा.",
              hi: "हमारे ऋण सलाहकार निशुल्क मार्गदर्शन के लिए हमेशा उपलब्ध हैं। नीचे दिया गया फॉर्म भरें या सीधे कॉल करें।",
              en: "Our loan experts are ready to assist you. Fill out the inquiry form or call our helpline.",
            })}
          </p>
        </Reveal>

        <ScrollFocusFrame yRange={28} minScale={0.97}>
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 bg-[#efeae1] rounded-[30px] border border-[#e0d8cb] p-6 sm:p-10 lg:p-12 shadow-[0_24px_56px_-34px_rgba(23,23,21,0.14)]">
            <div className="lg:col-span-5 space-y-6 border-b lg:border-b-0 lg:border-r border-[#dcd3c4] pb-8 lg:pb-0 lg:pr-8">
              <h3 className="text-xl sm:text-2xl font-black text-[#171715] tracking-tight">
                {pickLang(lang, {
                  mr: "मुख्यालय आणि शाखा कार्यालय",
                  hi: "मुख्यालय और शाखा नेटवर्क",
                  en: "Headquarters & Branch Network",
                })}
              </h3>

              <div className="space-y-5 text-sm text-[#4b4b45]">
                <div className="flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-full bg-[#fffdfa] border border-[#dfd5c7] text-[#896347] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <strong className="block text-[#171715] font-bold">
                      {pickLang(lang, {
                        mr: "पुणे मुख्य कार्यालय:",
                        hi: "पुणे मुख्य कार्यालय:",
                        en: "Pune Main Office:",
                      })}
                    </strong>
                    <span className="leading-relaxed block mt-0.5">
                      {officeAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-full bg-[#fffdfa] border border-[#dfd5c7] text-[#896347] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <strong className="block text-[#171715] font-bold">
                      {pickLang(lang, {
                        mr: "हेल्पलाईन व व्हॉट्सॲप नंबर:",
                        hi: "हेल्पलाइन एवं व्हाट्सएप नंबर:",
                        en: "Helpline & WhatsApp Number:",
                      })}
                    </strong>
                    <a
                      href={`tel:${helpline.replace(/\D/g, "")}`}
                      className="text-[#896347] font-extrabold text-base block hover:text-[#171715] transition-colors tabular-nums"
                    >
                      {helpline}
                    </a>
                    <span className="text-[11px] text-[#6e6c63] block mt-0.5">
                      {pickLang(lang, {
                        mr: "24/7 ग्राहक सेवा व थेट कर्ज चौकशी",
                        hi: "24/7 ग्राहक सहायता एवं तुरंत ऋण पूछताछ",
                        en: "24/7 Customer Support & Loan Inquiries",
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-full bg-[#fffdfa] border border-[#dfd5c7] text-[#896347] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <strong className="block text-[#171715] font-bold">
                      {pickLang(lang, {
                        mr: "ईमेल संपर्क:",
                        hi: "आधिकारिक ईमेल:",
                        en: "Official Email:",
                      })}
                    </strong>
                    <a
                      href={`mailto:${email}`}
                      className="hover:text-[#896347] transition-colors block mt-0.5"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-full bg-[#fffdfa] border border-[#dfd5c7] text-[#896347] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <strong className="block text-[#171715] font-bold">
                      {pickLang(lang, {
                        mr: "कार्यालयीन वेळ:",
                        hi: "कार्यालय समय:",
                        en: "Working Hours:",
                      })}
                    </strong>
                    <span className="block mt-0.5">{officeTimings}</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#dcd3c4]">
                <span className="text-[11px] font-bold text-[#896347] uppercase tracking-widest block mb-3">
                  {pickLang(lang, {
                    mr: "महाराष्ट्रभरातील इतर प्रमुख केंद्रे:",
                    hi: "महाराष्ट्र भर में अन्य प्रमुख केंद्र:",
                    en: "Other Key Regional Centers:",
                  })}
                </span>
                <div className="flex flex-wrap gap-2 text-xs">
                  {REGIONAL_CENTERS.map((city) => (
                    <span
                      key={city.en}
                      className="px-3 py-1.5 bg-[#fffdfa] border border-[#dfd5c7] text-[#32322e] rounded-full hover:border-[#ae886b] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {pickLang(lang, city)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#fffdfa] rounded-[24px] p-6 sm:p-8 border border-[#e3ddd2]">
              <h3 className="text-xl sm:text-2xl font-black text-[#171715] mb-1.5 tracking-tight">
                {pickLang(lang, {
                  mr: "त्वरित संदेश पाठवा",
                  hi: "तुरंत पूछताछ भेजें",
                  en: "Send an Instant Inquiry",
                })}
              </h3>
              <p className="text-xs sm:text-sm text-[#6e6c63] mb-6">
                {pickLang(lang, {
                  mr: "तुमची प्राथमिक माहिती भरा, आमचा कर्ज तज्ञ 30 मिनिटांच्या आत कॉल करेल.",
                  hi: "अपनी जानकारी भरें, हमारे ऋण विशेषज्ञ 30 मिनट के भीतर आपसे संपर्क करेंगे।",
                  en: "Share your details and an advisor will contact you within 30 minutes.",
                })}
              </p>

              {submitted ? (
                <div className="bg-[#f4ece2] border border-[#dfd0bf] rounded-2xl p-7 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#896347] mx-auto" />
                  <h4 className="text-lg font-bold text-[#171715]">
                    {pickLang(lang, {
                      mr: "संदेश यशस्वीरीत्या पाठवला!",
                      hi: "पूछताछ सफलतापूर्वक सबमिट हो गई!",
                      en: "Inquiry Submitted!",
                    })}
                  </h4>
                  <p className="text-xs text-[#4b4b45]">
                    {pickLang(lang, {
                      mr: "आमचे तज्ञ लवकरच तुमच्या मोबाईलवर संपर्क साधून कर्ज प्रक्रियेची माहिती देतील.",
                      hi: "हमारे विशेषज्ञ शीघ्र ही आपके मोबाइल पर संपर्क कर ऋण प्रक्रिया की जानकारी देंगे।",
                      en: "Our specialist will connect with you via mobile shortly.",
                    })}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#32322e] mb-1.5">
                        {pickLang(lang, {
                          mr: "तुमचे नाव *",
                          hi: "आपका नाम *",
                          en: "Your Name *",
                        })}
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder={pickLang(lang, {
                          mr: "उदा. सचिन कदम",
                          hi: "उदा. सचिन कदम",
                          en: "e.g. Sachin Kadam",
                        })}
                        className="w-full px-3.5 py-3 rounded-xl border border-[#d9d4ca] bg-[#fbfaf7] text-sm text-[#171715] placeholder-[#8f8c82] focus:border-[#ae886b] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#32322e] mb-1.5">
                        {pickLang(lang, {
                          mr: "मोबाईल नंबर *",
                          hi: "मोबाइल नंबर *",
                          en: "Phone Number *",
                        })}
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="98XXXXXXXX"
                        className="w-full px-3.5 py-3 rounded-xl border border-[#d9d4ca] bg-[#fbfaf7] text-sm text-[#171715] placeholder-[#8f8c82] focus:border-[#ae886b] focus:bg-white transition-all tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#32322e] mb-1.5">
                      {pickLang(lang, {
                        mr: "कोणत्या कर्जात रस आहे?",
                        hi: "किस ऋण योजना में रुचि है?",
                        en: "Loan Product Interested In",
                      })}
                    </label>
                    <NovaSelect
                      name="loanType"
                      value={formState.loanType}
                      onChange={(val) =>
                        setFormState((prev) => ({
                          ...prev,
                          loanType: val,
                        }))
                      }
                      ariaLabel={pickLang(lang, {
                        mr: "कोणत्या कर्जात रस आहे?",
                        hi: "किस ऋण योजना में रुचि है?",
                        en: "Loan Product Interested In",
                      })}
                      className="bg-[#fbfaf7] border-[#d9d4ca] py-3"
                      options={[
                        {
                          value: "personal",
                          label: pickLang(lang, {
                            mr: "वैयक्तिक कर्ज (Personal Loan)",
                            hi: "व्यक्तिगत ऋण (Personal Loan)",
                            en: "Personal Loan",
                          }),
                        },
                        {
                          value: "home",
                          label: pickLang(lang, {
                            mr: "गृह कर्ज (Home Loan)",
                            hi: "गृह ऋण (Home Loan)",
                            en: "Home Loan",
                          }),
                        },
                        {
                          value: "business",
                          label: pickLang(lang, {
                            mr: "व्यवसाय कर्ज (Business Loan)",
                            hi: "व्यापार ऋण (Business Loan)",
                            en: "Business Loan",
                          }),
                        },
                        {
                          value: "kisan",
                          label: pickLang(lang, {
                            mr: "कृषी / शेती कर्ज (Kisan Loan)",
                            hi: "कृषि / किसान ऋण (Kisan Loan)",
                            en: "Agriculture / Kisan Loan",
                          }),
                        },
                        {
                          value: "gold",
                          label: pickLang(lang, {
                            mr: "सुवर्ण कर्ज (Gold Loan)",
                            hi: "स्वर्ण ऋण (Gold Loan)",
                            en: "Gold Loan",
                          }),
                        },
                        {
                          value: "vehicle",
                          label: pickLang(lang, {
                            mr: "वाहन कर्ज (Vehicle Loan)",
                            hi: "वाहन ऋण (Vehicle Loan)",
                            en: "Vehicle Loan",
                          }),
                        },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#32322e] mb-1.5">
                      {pickLang(lang, {
                        mr: "संदेश किंवा विचारणा",
                        hi: "संदेश या पूछताछ",
                        en: "Your Message",
                      })}
                    </label>
                    <textarea
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder={pickLang(lang, {
                        mr: "तुमची कर्जाची गरज किंवा शंका येथे लिहा...",
                        hi: "अपनी ऋण आवश्यकता या प्रश्न यहां लिखें...",
                        en: "Specify requirements or questions...",
                      })}
                      className="w-full px-3.5 py-3 rounded-xl border border-[#d9d4ca] bg-[#fbfaf7] text-sm text-[#171715] placeholder-[#8f8c82] focus:border-[#ae886b] focus:bg-white transition-all"
                    />
                  </div>

                  <RollButton
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#171715] hover:bg-[#896347] text-white text-sm font-bold"
                    icon={<Send className="w-4 h-4 text-[#dfc4ad]" />}
                  >
                    {pickLang(lang, {
                      mr: "संदेश पाठवा (Submit Inquiry)",
                      hi: "संदेश भेजें (Submit Inquiry)",
                      en: "Send Inquiry",
                    })}
                  </RollButton>
                </form>
              )}
            </div>
          </div>
        </ScrollFocusFrame>
      </div>
    </section>
  );
}
