import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  IndianRupee,
  Laptop,
  Printer,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { useDialogAccessibility } from "../hooks/useDialogAccessibility.js";
import { formatINR } from "../utils/finance.js";
import { pickLang } from "../utils/i18n.js";
import {
  buildApplicationWhatsAppUrl,
  openExternalUrl,
} from "../utils/whatsapp.js";
import { EDITORIAL_EASE, RollButton } from "./motion/MotionPrimitives.jsx";
import { WhatsAppIcon } from "./WhatsAppIcon.jsx";

const WIZARD_STEPS = [
  { key: "personal", icon: User },
  { key: "kyc", icon: CreditCard },
  { key: "employment", icon: Briefcase },
  { key: "loan", icon: IndianRupee },
  { key: "review", icon: CheckCircle2 },
];

export function ApplyModal() {
  const {
    lang,
    isApplyModalOpen,
    closeApplyModal,
    selectedLoanType,
    loanProducts,
    calculateEmi,
    submitApplication,
    siteSettings,
  } = useLoan();

  const dialogRef = useRef(null);
  useDialogAccessibility(isApplyModalOpen, closeApplyModal, dialogRef);

  const [step, setStep] = useState(1);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copiedId, setCopiedId] = useState(false);
  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    city: "पुणे (Pune)",
    state: "Maharashtra",
    aadhaar: "",
    pan: "",
    employment: "Salaried",
    customEmployment: "",
    company: "",
    income: 45000,
    loanType: selectedLoanType || "personal",
    amount: 500000,
    tenure: 36,
    purpose: "",
  });

  useEffect(() => {
    if (selectedLoanType) {
      setFormData((prev) => ({ ...prev, loanType: selectedLoanType }));
    }
  }, [selectedLoanType]);

  useEffect(() => {
    if (isApplyModalOpen) {
      setStep(1);
      setSubmittedRecord(null);
      setErrors({});
      setTermsAccepted(false);
    }
  }, [isApplyModalOpen]);

  const whatsappNumber = siteSettings?.whatsappNumber || "918010061527";

  const selectedProduct =
    loanProducts.find((item) => item.id === formData.loanType) || loanProducts[0];
  const activeRate = selectedProduct ? parseFloat(selectedProduct.rate) : 10.5;
  const previewEmi = calculateEmi(
    Number(formData.amount) || 0,
    activeRate,
    Number(formData.tenure) || 12,
  );
  const resolvedEmployment =
    formData.employment === "Other"
      ? formData.customEmployment.trim() || "Other"
      : formData.employment;

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (name === "employment" && value !== "Other" && errors.customEmployment) {
      setErrors((prev) => ({ ...prev, customEmployment: null }));
    }
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1) {
      if (!formData.name.trim()) {
        nextErrors.name = pickLang(lang, {
          mr: "नाव भरणे आवश्यक आहे",
          hi: "नाम दर्ज करना आवश्यक है",
          en: "Name is required",
        });
      }
      if (!formData.mobile || formData.mobile.replace(/\D/g, "").length !== 10) {
        nextErrors.mobile = pickLang(lang, {
          mr: "10 अंकी वैध मोबाईल नंबर टाका",
          hi: "मान्य 10 अंकों का मोबाइल नंबर दर्ज करें",
          en: "Valid 10-digit mobile is required",
        });
      }
      if (!formData.city.trim()) {
        nextErrors.city = pickLang(lang, {
          mr: "शहर भरणे आवश्यक आहे",
          hi: "शहर दर्ज करना आवश्यक है",
          en: "City is required",
        });
      }
    } else if (targetStep === 2) {
      if (!/^\d{12}$/.test(formData.aadhaar)) {
        nextErrors.aadhaar = pickLang(lang, {
          mr: "केवळ 12 अंकी वैध आधार क्रमांक टाका",
          hi: "केवल 12 अंकों का मान्य आधार नंबर दर्ज करें",
          en: "Please enter a valid 12-digit Aadhaar number",
        });
      }
      if (
        !formData.pan ||
        !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(formData.pan.trim())
      ) {
        nextErrors.pan = pickLang(lang, {
          mr: "वैध 10 अंकी पॅन क्रमांक टाका (उदा. ABCDE1234F)",
          hi: "मान्य 10 अक्षर-अंकीय पैन नंबर दर्ज करें (उदा. ABCDE1234F)",
          en: "Valid 10-digit PAN format required (e.g. ABCDE1234F)",
        });
      }
    } else if (targetStep === 3) {
      if (
        formData.employment === "Other" &&
        !formData.customEmployment.trim()
      ) {
        nextErrors.customEmployment = pickLang(lang, {
          mr: "कृपया तुमचा रोजगाराचा प्रकार लिहा",
          hi: "कृपया अपना रोजगार प्रकार दर्ज करें",
          en: "Please enter your employment type",
        });
      }
      if (!formData.income || Number(formData.income) < 10000) {
        nextErrors.income = pickLang(lang, {
          mr: "किमान मासिक उत्पन्न ₹10,000 असावे",
          hi: "न्यूनतम मासिक आय ₹10,000 होनी चाहिए",
          en: "Min monthly income ₹10,000 required",
        });
      }
    } else if (targetStep === 4) {
      if (!formData.amount || Number(formData.amount) < 25000) {
        nextErrors.amount = pickLang(lang, {
          mr: "किमान कर्ज मर्यादा ₹25,000 आहे",
          hi: "न्यूनतम ऋण राशि ₹25,000 है",
          en: "Min loan amount is ₹25,000",
        });
      }
      if (!formData.purpose.trim()) {
        nextErrors.purpose = pickLang(lang, {
          mr: "कर्जाचे कारण/उद्देश लिहा",
          hi: "ऋण का उद्देश्य लिखें",
          en: "Loan purpose is required",
        });
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = (event) => {
    event?.preventDefault();
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (step !== 5) return;
    if (!termsAccepted) {
      setErrors((prev) => ({
        ...prev,
        terms: pickLang(lang, {
          mr: "पुढे जाण्यापूर्वी कृपया अटी व शर्ती मान्य करा.",
          hi: "आगे बढ़ने से पहले कृपया नियम एवं शर्तें स्वीकार करें।",
          en: "Please accept the declaration before sending.",
        }),
      }));
      return;
    }

    const payload = {
      ...formData,
      employment: resolvedEmployment,
    };
    const record = submitApplication(payload);
    setSubmittedRecord(record);

    const shareUrl = buildApplicationWhatsAppUrl(record, lang, whatsappNumber);
    openExternalUrl(shareUrl);

    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (err) {
      console.log("Confetti err", err);
    }
  };

  const copyApplicationId = () => {
    if (!submittedRecord) return;
    navigator.clipboard.writeText(submittedRecord.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2500);
  };

  return (
    <AnimatePresence>
      {isApplyModalOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#171715]/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-xl bg-[#fffdfa] rounded-[26px] shadow-[0_32px_90px_-16px_rgba(23,23,21,0.45)] border border-[#e0dcd5] overflow-hidden max-h-[94dvh] flex flex-col my-auto"
          >
            <div className="nova-paper-grain bg-[#171715] text-white px-5 py-4 sm:px-6 sm:py-5 relative shrink-0">
              <button
                type="button"
                onClick={closeApplyModal}
                aria-label={pickLang(lang, {
                  mr: "बंद करा",
                  hi: "बंद करें",
                  en: "Close dialog",
                })}
                className="absolute top-3.5 right-3.5 p-2 text-[#bcb8af] hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 text-[#dfc4ad] text-[11px] font-bold uppercase tracking-wider mb-1 pr-9">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {pickLang(lang, {
                    mr: "100% सुरक्षित आणि जलद ऑनलाइन अर्ज",
                    hi: "100% सुरक्षित और तेज ऑनलाइन आवेदन",
                    en: "100% Secure & Fast Online Application",
                  })}
                </span>
              </div>

              <h3
                id="apply-dialog-title"
                className="text-lg sm:text-xl font-extrabold text-white pr-9"
              >
                {submittedRecord
                  ? pickLang(lang, {
                      mr: "अर्ज यशस्वीरीत्या सादर केला!",
                      hi: "आवेदन सफलतापूर्वक सबमिट हो गया!",
                      en: "Application Submitted Successfully!",
                    })
                  : pickLang(lang, {
                      mr: "कर्ज अर्ज फॉर्म (Loan Application)",
                      hi: "ऋण आवेदन फॉर्म (Loan Application)",
                      en: "Loan Application Form",
                    })}
              </h3>

              <p className="text-[11px] sm:text-xs text-[#bcb8af] mt-0.5">
                {submittedRecord
                  ? pickLang(lang, {
                      mr: "तुमची नोंदणी पूर्ण झाली आहे. आमचा प्रतिनिधी लवकरच संपर्क करेल.",
                      hi: "आपका पंजीकरण पूरा हो गया है। हमारे प्रतिनिधि शीघ्र ही आपसे संपर्क करेंगे।",
                      en: "Your application is registered. We will review and reach out soon.",
                    })
                  : pickLang(lang, {
                      mr: "फक्त 5 सोप्या पायऱ्यांमध्ये अर्ज पूर्ण करा आणि 24 तासांत मंजुरी मिळवा.",
                      hi: "केवल 5 आसान चरणों में आवेदन पूरा करें और 24 घंटे में स्वीकृति पाएं।",
                      en: "Complete in 5 quick steps for approval within 24 hours.",
                    })}
              </p>

              {!submittedRecord && (
                <div className="mt-4 flex items-center justify-between relative">
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/15 z-0" />
                  <motion.div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#dfc4ad] z-0"
                    initial={false}
                    animate={{
                      width: `${((step - 1) / (WIZARD_STEPS.length - 1)) * 100}%`,
                    }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  />
                  {WIZARD_STEPS.map((wizardStep, index) => {
                    const stepNum = index + 1;
                    const isCompleted = stepNum < step;
                    return (
                      <div
                        key={wizardStep.key}
                        className="relative z-10 flex flex-col items-center"
                      >
                        <div
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                            isCompleted
                              ? "bg-[#ae886b] text-white"
                              : stepNum === step
                                ? "bg-white text-[#171715] ring-4 ring-[#dfc4ad]/35"
                                : "bg-[#2a2824] text-[#9c988e]"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            stepNum
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6 flex-1 overscroll-contain">
              {submittedRecord ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className="text-center space-y-3 sm:space-y-4 py-1"
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-12 h-12 bg-[#f1e7dd] text-[#896347] rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg sm:text-xl font-black text-[#171715]">
                      {pickLang(lang, {
                        mr: "अभिनंदन! अर्ज प्राप्त झाला.",
                        hi: "बधाई हो! आवेदन प्राप्त हो गया।",
                        en: "Congratulations! Application Received.",
                      })}
                    </h4>
                    <p className="text-xs text-[#6e6c63]">
                      {pickLang(lang, {
                        mr: "तुमचा कर्ज अर्ज पडताळणी कक्षाकडे पाठवला गेला आहे.",
                        hi: "आपका ऋण आवेदन सत्यापन विभाग को भेज दिया गया है।",
                        en: "Your loan application is now in the verification pipeline.",
                      })}
                    </p>
                  </div>

                  <div className="bg-[#f4ece2] border border-[#e3d3c2] rounded-2xl p-3 flex items-center justify-between gap-2.5 text-[#171715] max-w-lg mx-auto">
                    <div className="flex items-center gap-2.5 text-left min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-black text-[#171715] flex items-center gap-1.5 truncate">
                          <span>
                            {pickLang(lang, {
                              mr: "व्हॉट्सॲपवर अर्ज उघडला गेला आहे",
                              hi: "व्हाट्सएप पर आवेदन साझा किया गया",
                              en: "Application Shared to WhatsApp",
                            })}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#6e6c63] truncate">
                          {pickLang(lang, {
                            mr: "मेसेज आपोआप उघडला नसल्यास खालील बटणावर क्लिक करा.",
                            hi: "यदि व्हाट्सएप विंडो नहीं खुली हो तो नीचे क्लिक करें।",
                            en: "If WhatsApp window did not open, click Open.",
                          })}
                        </div>
                      </div>
                    </div>
                    <a
                      href={buildApplicationWhatsAppUrl(
                        submittedRecord,
                        lang,
                        whatsappNumber,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs shrink-0 flex items-center gap-1 transition-transform hover:scale-105"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>
                        {pickLang(lang, {
                          mr: "उघडा",
                          hi: "खोलें",
                          en: "Open",
                        })}
                      </span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="bg-[#f7f4ee] border border-[#e2dcd2] rounded-2xl p-4 text-left space-y-2.5 max-w-lg mx-auto">
                    <div className="flex justify-between items-center pb-2 border-b border-[#e2dcd2]">
                      <span className="text-xs text-[#6e6c63] font-semibold">
                        {pickLang(lang, {
                          mr: "अर्ज क्रमांक (Application ID):",
                          hi: "आवेदन क्रमांक (Application ID):",
                          en: "Application ID:",
                        })}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-base font-black text-[#896347] tracking-wider font-mono">
                          {submittedRecord.id}
                        </span>
                        <button
                          type="button"
                          onClick={copyApplicationId}
                          className="px-2.5 py-1 text-[#32322e] hover:text-[#171715] rounded-full bg-white border border-[#e0dcd5] text-xs flex items-center gap-1 font-semibold transition-colors cursor-pointer"
                          title="Copy ID"
                        >
                          <Copy className="w-3 h-3" />
                          <span>
                            {copiedId
                              ? pickLang(lang, {
                                  mr: "कॉपी झाले!",
                                  hi: "कॉपी हो गया!",
                                  en: "Copied!",
                                })
                              : pickLang(lang, {
                                  mr: "कॉपी",
                                  hi: "कॉपी",
                                  en: "Copy",
                                })}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[#6e6c63]">
                          {pickLang(lang, {
                            mr: "अर्जदार नाव:",
                            hi: "आवेदक का नाम:",
                            en: "Applicant Name:",
                          })}
                        </span>
                        <div className="font-bold text-[#171715] truncate">
                          {submittedRecord.name}
                        </div>
                      </div>
                      <div>
                        <span className="text-[#6e6c63]">
                          {pickLang(lang, {
                            mr: "मोबाईल नंबर:",
                            hi: "मोबाइल नंबर:",
                            en: "Mobile Number:",
                          })}
                        </span>
                        <div className="font-bold text-[#171715] tabular-nums">
                          {submittedRecord.mobile}
                        </div>
                      </div>
                      <div>
                        <span className="text-[#6e6c63]">
                          {pickLang(lang, {
                            mr: "कर्ज योजना:",
                            hi: "ऋण योजना:",
                            en: "Loan Type:",
                          })}
                        </span>
                        <div className="font-bold text-[#171715]">
                          {submittedRecord.loanName}
                        </div>
                      </div>
                      <div>
                        <span className="text-[#6e6c63]">
                          {pickLang(lang, {
                            mr: "मागणी केलेली रक्कम:",
                            hi: "मांगी गई राशि:",
                            en: "Requested Amount:",
                          })}
                        </span>
                        <div className="font-bold text-[#896347] tabular-nums">
                          {formatINR(submittedRecord.amount)}
                        </div>
                      </div>
                      <div>
                        <span className="text-[#6e6c63]">
                          {pickLang(lang, {
                            mr: "कालावधी:",
                            hi: "अवधि:",
                            en: "Tenure:",
                          })}
                        </span>
                        <div className="font-bold text-[#171715] tabular-nums">
                          {submittedRecord.tenure}{" "}
                          {pickLang(lang, {
                            mr: "महिने",
                            hi: "महीने",
                            en: "Months",
                          })}
                        </div>
                      </div>
                      <div>
                        <span className="text-[#6e6c63]">
                          {pickLang(lang, {
                            mr: "मासिक अंदाजित EMI:",
                            hi: "अनुमानित मासिक EMI:",
                            en: "Est. Monthly EMI:",
                          })}
                        </span>
                        <div className="font-bold text-[#171715] tabular-nums">
                          {formatINR(submittedRecord.monthlyEmi)}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#e2dcd2] text-[11px] text-[#6e6c63] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#896347] shrink-0" />
                      <span>
                        {pickLang(lang, {
                          mr: "पुढील माहिती एसएमएस व व्हॉट्सॲपवर पाठवली जाईल.",
                          hi: "आगे की जानकारी SMS और व्हाट्सएप पर भेजी जाएगी।",
                          en: "Further updates will be sent via SMS and WhatsApp.",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 max-w-lg mx-auto">
                    <a
                      href={buildApplicationWhatsAppUrl(
                        submittedRecord,
                        lang,
                        whatsappNumber,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="col-span-2 sm:col-span-1 px-3 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span className="truncate">WhatsApp</span>
                    </a>

                    <a
                      href={buildApplicationWhatsAppUrl(
                        submittedRecord,
                        lang,
                        whatsappNumber,
                        true,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2.5 rounded-full bg-[#171715] hover:bg-[#2c2b26] text-[#dfc4ad] font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      title="Direct WhatsApp Web on Laptop"
                    >
                      <Laptop className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Web</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-3 py-2.5 rounded-full bg-[#efeae1] hover:bg-[#e4ddd0] text-[#32322e] font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {pickLang(lang, {
                          mr: "प्रिंट",
                          hi: "प्रिंट",
                          en: "Print",
                        })}
                      </span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    >
                      {step === 1 && (
                        <div className="space-y-4">
                          <h4 className="text-base font-bold text-[#171715] border-b border-[#e8e2d7] pb-2 flex items-center gap-2">
                            <User className="w-4 h-4 text-[#896347]" />
                            <span>
                              {pickLang(lang, {
                                mr: "पायरी 1: वैयक्तिक व संपर्क माहिती",
                                hi: "चरण 1: व्यक्तिगत एवं संपर्क जानकारी",
                                en: "Step 1: Personal & Contact Information",
                              })}
                            </span>
                          </h4>

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "पूर्ण नाव (आधार कार्डाप्रमाणे) *",
                                hi: "पूरा नाम (आधार कार्ड के अनुसार) *",
                                en: "Full Name (as per Aadhaar) *",
                              })}
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleFieldChange}
                              placeholder={pickLang(lang, {
                                mr: "उदा. सचिन रमेश कदम",
                                hi: "उदा. सचिन रमेश कदम",
                                en: "e.g. Sachin Ramesh Kadam",
                              })}
                              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171715] ${
                                errors.name
                                  ? "border-red-500 bg-red-50"
                                  : "border-[#d9d4ca] bg-white"
                              }`}
                            />
                            {errors.name && (
                              <p className="text-xs text-red-600 mt-1">
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "मोबाईल नंबर (10 अंकी) *",
                                  hi: "मोबाइल नंबर (10 अंक) *",
                                  en: "Mobile Number (10 digits) *",
                                })}
                              </label>
                              <input
                                type="tel"
                                name="mobile"
                                maxLength={10}
                                value={formData.mobile}
                                onChange={handleFieldChange}
                                placeholder="98XXXXXXXX"
                                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171715] ${
                                  errors.mobile
                                    ? "border-red-500 bg-red-50"
                                    : "border-[#d9d4ca] bg-white"
                                }`}
                              />
                              {errors.mobile && (
                                <p className="text-xs text-red-600 mt-1">
                                  {errors.mobile}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "ईमेल पत्ता",
                                  hi: "ईमेल पता",
                                  en: "Email Address",
                                })}
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleFieldChange}
                                placeholder="sachin@gmail.com"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm text-[#171715] bg-white"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "शहर / गाव *",
                                  hi: "शहर / गांव *",
                                  en: "City / Village *",
                                })}
                              </label>
                              <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleFieldChange}
                                placeholder={pickLang(lang, {
                                  mr: "उदा. पुणे, नाशिक, सातारा",
                                  hi: "उदा. पुणे, नासिक, सतारा",
                                  en: "e.g. Pune, Nashik, Satara",
                                })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm text-[#171715] bg-white"
                              />
                              {errors.city && (
                                <p className="text-xs text-red-600 mt-1">
                                  {errors.city}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "राज्य",
                                  hi: "राज्य",
                                  en: "State",
                                })}
                              </label>
                              <input
                                type="text"
                                name="state"
                                value={formData.state}
                                onChange={handleFieldChange}
                                readOnly
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm text-[#4b4b45] bg-[#f4f0e9]"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-4">
                          <h4 className="text-base font-bold text-[#171715] border-b border-[#e8e2d7] pb-2 flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-[#896347]" />
                            <span>
                              {pickLang(lang, {
                                mr: "पायरी 2: केवायसी व ओळख पडताळणी",
                                hi: "चरण 2: KYC और पहचान सत्यापन",
                                en: "Step 2: KYC & Identity Verification",
                              })}
                            </span>
                          </h4>

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "आधार कार्ड क्रमांक (12 अंकी) *",
                                hi: "आधार कार्ड नंबर (12 अंक) *",
                                en: "Aadhaar Number (12 digits) *",
                              })}
                            </label>
                            <input
                              type="text"
                              name="aadhaar"
                              inputMode="numeric"
                              pattern="[0-9]{12}"
                              maxLength={12}
                              value={formData.aadhaar}
                              onChange={(e) => {
                                const digitsOnly = e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 12);
                                setFormData((prev) => ({
                                  ...prev,
                                  aadhaar: digitsOnly,
                                }));
                                if (errors.aadhaar) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    aadhaar: null,
                                  }));
                                }
                              }}
                              placeholder="123456789012"
                              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171715] font-mono tracking-wider ${
                                errors.aadhaar
                                  ? "border-red-500 bg-red-50"
                                  : "border-[#d9d4ca] bg-white"
                              }`}
                            />
                            {errors.aadhaar && (
                              <p className="text-xs text-red-600 mt-1">
                                {errors.aadhaar}
                              </p>
                            )}
                            <span className="text-[11px] text-[#6e6c63]">
                              {pickLang(lang, {
                                mr: "तुमचा डेटा UIDAI आणि RBI नियमांनुसार एनक्रिप्टेड राहील.",
                                hi: "आपका डेटा UIDAI और RBI नियमों के अनुसार सुरक्षित रहेगा।",
                                en: "Encrypted per UIDAI standards.",
                              })}
                            </span>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "पॅन कार्ड क्रमांक (PAN Card) *",
                                hi: "पैन कार्ड नंबर (PAN Card) *",
                                en: "PAN Card Number *",
                              })}
                            </label>
                            <input
                              type="text"
                              name="pan"
                              maxLength={10}
                              value={formData.pan}
                              onChange={(e) => {
                                setFormData((prev) => ({
                                  ...prev,
                                  pan: e.target.value.toUpperCase(),
                                }));
                                if (errors.pan) {
                                  setErrors((prev) => ({ ...prev, pan: null }));
                                }
                              }}
                              placeholder="ABCDE1234F"
                              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171715] uppercase font-mono ${
                                errors.pan
                                  ? "border-red-500 bg-red-50"
                                  : "border-[#d9d4ca] bg-white"
                              }`}
                            />
                            {errors.pan && (
                              <p className="text-xs text-red-600 mt-1">
                                {errors.pan}
                              </p>
                            )}
                          </div>

                          <div className="bg-[#f4ece2] p-3.5 rounded-xl border border-[#e3d3c2] text-xs text-[#4b4b45] flex items-start gap-2">
                            <ShieldCheck className="w-4 h-4 text-[#896347] shrink-0 mt-0.5" />
                            <span>
                              {pickLang(lang, {
                                mr: "आधार व पॅन क्रमांकाच्या आधारे प्राथमिक पात्रता व सिबिल स्कोअर त्वरित तपासला जाईल.",
                                hi: "आधार और पैन विवरण के आधार पर प्रारंभिक पात्रता व क्रेडिट स्कोर तुरंत जांचा जाता है।",
                                en: "Your PAN & Aadhaar details allow instant credit check without impacting your credit score negatively.",
                              })}
                            </span>
                          </div>
                        </div>
                      )}

                      {step === 3 && (
                        <div className="space-y-4">
                          <h4 className="text-base font-bold text-[#171715] border-b border-[#e8e2d7] pb-2 flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-[#896347]" />
                            <span>
                              {pickLang(lang, {
                                mr: "पायरी 3: रोजगार आणि मासिक उत्पन्न",
                                hi: "चरण 3: रोजगार और मासिक आय",
                                en: "Step 3: Employment & Income",
                              })}
                            </span>
                          </h4>

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "रोजगाराचा प्रकार (Employment Type) *",
                                hi: "रोजगार का प्रकार (Employment Type) *",
                                en: "Employment Type *",
                              })}
                            </label>
                            <select
                              name="employment"
                              value={formData.employment}
                              onChange={handleFieldChange}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm font-semibold text-[#171715] bg-white"
                            >
                              <option value="Salaried">
                                {pickLang(lang, {
                                  mr: "वेतनधारक (Salaried / नोकरी)",
                                  hi: "वेतनभोगी (Salaried / नौकरी)",
                                  en: "Salaried Employee",
                                })}
                              </option>
                              <option value="Self-Employed">
                                {pickLang(lang, {
                                  mr: "व्यावसायिक / दुकानदार (Business)",
                                  hi: "व्यवसायी / दुकानदार (Business)",
                                  en: "Self-Employed / Business",
                                })}
                              </option>
                              <option value="Farmer">
                                {pickLang(lang, {
                                  mr: "शेतकरी बंधू (Farmer / Agriculture)",
                                  hi: "किसान (Farmer / कृषि)",
                                  en: "Farmer / Agriculturalist",
                                })}
                              </option>
                              <option value="Professional">
                                {pickLang(lang, {
                                  mr: "प्रोफेशनल (डॉक्टर / सीए / वकील)",
                                  hi: "पेशेवर (डॉक्टर / सीए / वकील)",
                                  en: "Doctor / CA / Lawyer",
                                })}
                              </option>
                              <option value="Other">
                                {pickLang(lang, {
                                  mr: "इतर (Other)",
                                  hi: "अन्य (Other)",
                                  en: "Other",
                                })}
                              </option>
                            </select>
                          </div>

                          {formData.employment === "Other" && (
                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "तुमचा रोजगाराचा प्रकार लिहा *",
                                  hi: "अपना रोजगार प्रकार लिखें *",
                                  en: "Enter Your Employment Type *",
                                })}
                              </label>
                              <input
                                type="text"
                                name="customEmployment"
                                value={formData.customEmployment}
                                onChange={handleFieldChange}
                                placeholder={pickLang(lang, {
                                  mr: "उदा. फ्रीलान्सर, शिक्षक, कंत्राटदार...",
                                  hi: "उदा. फ्रीलांसर, शिक्षक, ठेकेदार...",
                                  en: "e.g. Freelancer, Teacher, Contractor...",
                                })}
                                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171715] ${
                                  errors.customEmployment
                                    ? "border-red-500 bg-red-50"
                                    : "border-[#d9d4ca] bg-white"
                                }`}
                              />
                              {errors.customEmployment && (
                                <p className="text-xs text-red-600 mt-1">
                                  {errors.customEmployment}
                                </p>
                              )}
                            </div>
                          )}

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "कंपनी / व्यवसायाचे नाव किंवा शेती तपशील",
                                hi: "कंपनी / व्यवसाय का नाम या कृषि विवरण",
                                en: "Company / Business / Farm details",
                              })}
                            </label>
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleFieldChange}
                              placeholder={pickLang(lang, {
                                mr: "उदा. टाटा मोटर्स / किराणा स्टोअर्स / शेतकरी",
                                hi: "उदा. टाटा मोटर्स / किराना स्टोर / किसान",
                                en: "e.g. Tata Motors / Retail Shop",
                              })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm text-[#171715] bg-white"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <label className="text-xs font-bold text-[#32322e]">
                                {pickLang(lang, {
                                  mr: "मासिक निव्वळ उत्पन्न (Monthly In-hand Income) *",
                                  hi: "मासिक शुद्ध आय (Monthly In-hand Income) *",
                                  en: "Monthly Net Income *",
                                })}
                              </label>
                              <span className="text-sm font-black text-[#896347] tabular-nums">
                                {formatINR(formData.income)}
                              </span>
                            </div>
                            <input
                              type="number"
                              name="income"
                              step={1000}
                              value={formData.income}
                              onChange={handleFieldChange}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm text-[#171715] bg-white"
                            />
                            {errors.income && (
                              <p className="text-xs text-red-600 mt-1">
                                {errors.income}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {step === 4 && (
                        <div className="space-y-4">
                          <h4 className="text-base font-bold text-[#171715] border-b border-[#e8e2d7] pb-2 flex items-center gap-2">
                            <IndianRupee className="w-4 h-4 text-[#896347]" />
                            <span>
                              {pickLang(lang, {
                                mr: "पायरी 4: कर्जाची गरज आणि तपशील",
                                hi: "चरण 4: ऋण आवश्यकता एवं विवरण",
                                en: "Step 4: Loan Requirement",
                              })}
                            </span>
                          </h4>

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "कर्ज योजना निवडा (Loan Type) *",
                                hi: "ऋण योजना चुनें (Loan Type) *",
                                en: "Select Loan Type *",
                              })}
                            </label>
                            <select
                              name="loanType"
                              value={formData.loanType}
                              onChange={handleFieldChange}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm font-semibold text-[#171715] bg-white"
                            >
                              {loanProducts.map((product) => (
                                <option key={product.id} value={product.id}>
                                  {pickLang(lang, {
                                    mr: `${product.nameMr} (@ ${product.rate})`,
                                    hi: `${product.nameHi || product.nameEn} (@ ${product.rate})`,
                                    en: `${product.nameEn} (@ ${product.rate})`,
                                  })}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "मागणी केलेली रक्कम (Amount in ₹) *",
                                  hi: "मांगी गई ऋण राशि (Amount in ₹) *",
                                  en: "Loan Amount Requested *",
                                })}
                              </label>
                              <input
                                type="number"
                                name="amount"
                                step={10000}
                                value={formData.amount}
                                onChange={handleFieldChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm text-[#171715] font-semibold bg-white"
                              />
                              {errors.amount && (
                                <p className="text-xs text-red-600 mt-1">
                                  {errors.amount}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#32322e] mb-1">
                                {pickLang(lang, {
                                  mr: "परतफेड कालावधी (Tenure in Months) *",
                                  hi: "भुगतान अवधि (महीनों में) *",
                                  en: "Tenure (Months) *",
                                })}
                              </label>
                              <select
                                name="tenure"
                                value={formData.tenure}
                                onChange={handleFieldChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d9d4ca] text-sm font-semibold text-[#171715] bg-white"
                              >
                                <option value={12}>
                                  12{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (1 वर्ष)",
                                    hi: "महीने (1 वर्ष)",
                                    en: "Months (1 Yr)",
                                  })}
                                </option>
                                <option value={24}>
                                  24{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (2 वर्षे)",
                                    hi: "महीने (2 वर्ष)",
                                    en: "Months (2 Yrs)",
                                  })}
                                </option>
                                <option value={36}>
                                  36{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (3 वर्षे)",
                                    hi: "महीने (3 वर्ष)",
                                    en: "Months (3 Yrs)",
                                  })}
                                </option>
                                <option value={60}>
                                  60{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (5 वर्षे)",
                                    hi: "महीने (5 वर्ष)",
                                    en: "Months (5 Yrs)",
                                  })}
                                </option>
                                <option value={84}>
                                  84{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (7 वर्षे)",
                                    hi: "महीने (7 वर्ष)",
                                    en: "Months (7 Yrs)",
                                  })}
                                </option>
                                <option value={120}>
                                  120{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (10 वर्षे)",
                                    hi: "महीने (10 वर्ष)",
                                    en: "Months (10 Yrs)",
                                  })}
                                </option>
                                <option value={240}>
                                  240{" "}
                                  {pickLang(lang, {
                                    mr: "महिने (20 वर्षे)",
                                    hi: "महीने (20 वर्ष)",
                                    en: "Months (20 Yrs)",
                                  })}
                                </option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#32322e] mb-1">
                              {pickLang(lang, {
                                mr: "कर्जाचा उद्देश (Loan Purpose) *",
                                hi: "ऋण का उद्देश्य (Loan Purpose) *",
                                en: "Purpose of Loan *",
                              })}
                            </label>
                            <textarea
                              name="purpose"
                              rows={2}
                              value={formData.purpose}
                              onChange={handleFieldChange}
                              placeholder={pickLang(lang, {
                                mr: "उदा. घर दुरुस्ती, लग्न, नवीन यंत्रसामग्री, ठिबक सिंचन...",
                                hi: "उदा. घर मरम्मत, शादी, नई मशीनरी, सिंचाई...",
                                en: "e.g. Home Renovation, Business expansion, Medical...",
                              })}
                              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171715] ${
                                errors.purpose
                                  ? "border-red-500 bg-red-50"
                                  : "border-[#d9d4ca] bg-white"
                              }`}
                            />
                            {errors.purpose && (
                              <p className="text-xs text-red-600 mt-1">
                                {errors.purpose}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {step === 5 && (
                        <div className="space-y-4">
                          <h4 className="text-base font-bold text-[#171715] border-b border-[#e8e2d7] pb-2 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#896347]" />
                            <span>
                              {pickLang(lang, {
                                mr: "पायरी 5: माहिती तपासा आणि व्हॉट्सॲपवर पाठवा",
                                hi: "चरण 5: विवरण जांचें और व्हाट्सएप पर भेजें",
                                en: "Step 5: Review Details & Send on WhatsApp",
                              })}
                            </span>
                          </h4>

                          <p className="text-xs text-[#6e6c63]">
                            {pickLang(lang, {
                              mr: "तुम्ही भरलेली सर्व माहिती तपासा आणि थेट व्हॉट्सॲपवर पाठवा.",
                              hi: "कृपया दर्ज किया गया विवरण जांचें और सीधे व्हाट्सएप पर भेजें।",
                              en: "Review your entered loan details below and send directly to our specialist on WhatsApp.",
                            })}
                          </p>

                          <div className="bg-[#f7f4ee] border border-[#e2dcd2] rounded-2xl p-4 space-y-3 text-xs">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-[#e5dfd4]">
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "अर्जदाराचे नाव",
                                    hi: "आवेदक का नाम",
                                    en: "Applicant Name",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715]">
                                  {formData.name}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "मोबाईल नंबर",
                                    hi: "मोबाइल नंबर",
                                    en: "Mobile Number",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715] tabular-nums">
                                  {formData.mobile}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "शहर / राज्य",
                                    hi: "शहर / राज्य",
                                    en: "City / State",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715]">
                                  {formData.city}, {formData.state}
                                </span>
                              </div>
                              {formData.email && (
                                <div>
                                  <span className="text-[11px] text-[#6e6c63] block">
                                    {pickLang(lang, {
                                      mr: "ईमेल पत्ता",
                                      hi: "ईमेल पता",
                                      en: "Email",
                                    })}
                                  </span>
                                  <span className="font-bold text-[#171715] break-all">
                                    {formData.email}
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-[#e5dfd4]">
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "आधार क्रमांक",
                                    hi: "आधार नंबर",
                                    en: "Aadhaar Number",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715] font-mono">
                                  {formData.aadhaar}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "पॅन कार्ड क्रमांक",
                                    hi: "पैन नंबर",
                                    en: "PAN Number",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715] font-mono uppercase">
                                  {formData.pan}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "रोजगार प्रकार",
                                    hi: "रोजगार प्रकार",
                                    en: "Employment Type",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715]">
                                  {resolvedEmployment}
                                  {formData.company ? ` (${formData.company})` : ""}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "मासिक निव्वळ उत्पन्न",
                                    hi: "मासिक शुद्ध आय",
                                    en: "Monthly Net Income",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715] tabular-nums">
                                  {formatINR(formData.income)}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "कर्ज योजना",
                                    hi: "ऋण योजना",
                                    en: "Loan Type",
                                  })}
                                </span>
                                <span className="font-bold text-[#896347]">
                                  {selectedProduct
                                    ? pickLang(lang, {
                                        mr: selectedProduct.nameMr,
                                        hi:
                                          selectedProduct.nameHi ||
                                          selectedProduct.nameEn,
                                        en: selectedProduct.nameEn,
                                      })
                                    : formData.loanType}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "कर्ज रक्कम",
                                    hi: "ऋण राशि",
                                    en: "Loan Amount",
                                  })}
                                </span>
                                <span className="font-black text-[#171715] tabular-nums">
                                  {formatINR(formData.amount)}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "कालावधी / अंदाजित EMI",
                                    hi: "अवधि / अनुमानित EMI",
                                    en: "Tenure / Est. EMI",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715] tabular-nums">
                                  {formData.tenure}{" "}
                                  {pickLang(lang, {
                                    mr: "महिने",
                                    hi: "महीने",
                                    en: "mo",
                                  })}{" "}
                                  • {formatINR(previewEmi)}/mo
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-[#6e6c63] block">
                                  {pickLang(lang, {
                                    mr: "उद्देश",
                                    hi: "उद्देश्य",
                                    en: "Purpose",
                                  })}
                                </span>
                                <span className="font-bold text-[#171715]">
                                  {formData.purpose}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-start gap-2 pt-1">
                            <input
                              type="checkbox"
                              id="terms"
                              checked={termsAccepted}
                              onChange={(e) => {
                                setTermsAccepted(e.target.checked);
                                if (e.target.checked && errors.terms) {
                                  setErrors((prev) => ({ ...prev, terms: null }));
                                }
                              }}
                              className="mt-0.5 rounded accent-[#896347] cursor-pointer"
                            />
                            <label
                              htmlFor="terms"
                              className="text-[11px] text-[#4b4b45] cursor-pointer"
                            >
                              {pickLang(lang, {
                                mr: "मी सर्व अटी व शर्ती मान्य करतो आणि दिलेली सर्व माहिती सत्य असल्याचे घोषित करतो.",
                                hi: "मैं सभी नियम और शर्तों से सहमत हूं तथा घोषणा करता/करती हूं कि दी गई जानकारी सही है।",
                                en: "I declare that the information provided is accurate and agree to terms & credit checks.",
                              })}
                            </label>
                          </div>

                          {errors.terms && (
                            <p role="alert" className="text-xs text-red-600">
                              {errors.terms}
                            </p>
                          )}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between pt-4 border-t border-[#e8e2d7]">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-4 py-2.5 rounded-full border border-[#d6cfc2] text-xs font-bold text-[#32322e] hover:bg-[#f3efe7] transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>
                          {pickLang(lang, {
                            mr: "मागे",
                            hi: "पीछे",
                            en: "Back",
                          })}
                        </span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 5 ? (
                      <RollButton
                        key="next-step"
                        type="button"
                        onClick={handleNext}
                        className="px-6 py-2.5 bg-[#171715] hover:bg-[#2a2924] text-white text-xs"
                        icon={<ArrowRight className="w-4 h-4 text-[#dfc4ad]" />}
                      >
                        {pickLang(lang, {
                          mr: "पुढील पायरी",
                          hi: "अगला चरण",
                          en: "Next Step",
                        })}
                      </RollButton>
                    ) : (
                      <RollButton
                        key="submit-application"
                        type="submit"
                        className="px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-black shadow-[0_14px_28px_-12px_rgba(37,211,102,0.55)]"
                        icon={<WhatsAppIcon className="w-4 h-4" />}
                      >
                        {pickLang(lang, {
                          mr: "व्हॉट्सॲपवर पाठवा",
                          hi: "व्हाट्सएप पर भेजें",
                          en: "Send on WhatsApp",
                        })}
                      </RollButton>
                    )}
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
