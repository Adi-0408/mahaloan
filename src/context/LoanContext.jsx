import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_LOAN_PRODUCTS } from "../data/loanProducts.js";
import { DEMO_APPLICATIONS } from "../data/demoApplications.js";
import { DEFAULT_FAQS } from "../data/faqs.js";
import { DEFAULT_TESTIMONIALS } from "../data/testimonials.js";
import { DEFAULT_SITE_SETTINGS } from "../data/siteSettings.js";
import { calculateEmi } from "../utils/finance.js";
import { pickLang } from "../utils/i18n.js";

const STORAGE_KEYS = {
  lang: "mahaloan_nova_lang",
  settings: "mahaloan_nova_settings",
  products: "mahaloan_nova_products",
  faqs: "mahaloan_nova_faqs",
  testimonials: "mahaloan_nova_testimonials",
  applications: "mahaloan_nova_applications",
  adminAuth: "mahaloan_nova_admin_auth",
};

const VALID_LANGS = new Set(["mr", "hi", "en"]);
const LoanContext = createContext(null);

function readStoredJson(key, fallback) {
  try {
    if (typeof localStorage === "undefined") return fallback;
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to read ${key} from localStorage`, err);
  }
  return fallback;
}

export function LoanProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof localStorage === "undefined") return "mr";
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return VALID_LANGS.has(saved) ? saved : "mr";
  });

  const setLang = (nextLang) => {
    if (VALID_LANGS.has(nextLang)) {
      setLangState(nextLang);
    }
  };

  const [currentView, setCurrentView] = useState("customer");

  const [siteSettings, setSiteSettings] = useState(() => {
    const stored = readStoredJson(STORAGE_KEYS.settings, null);
    if (stored) {
      return {
        ...DEFAULT_SITE_SETTINGS,
        ...stored,
        helplinePhone: "+91 80100 61527",
        secondaryPhone: "+91 80100 61527",
        whatsappNumber: "918010061527",
      };
    }
    return DEFAULT_SITE_SETTINGS;
  });

  const [loanProducts, setLoanProducts] = useState(() => {
    const stored = readStoredJson(STORAGE_KEYS.products, null);
    if (Array.isArray(stored) && stored.length > 0) {
      return stored.map((item) => {
        const def = DEFAULT_LOAN_PRODUCTS.find((p) => p.id === item.id);
        return def ? { ...def, ...item } : item;
      });
    }
    return DEFAULT_LOAN_PRODUCTS;
  });

  const [faqs, setFaqs] = useState(() => {
    const stored = readStoredJson(STORAGE_KEYS.faqs, null);
    if (Array.isArray(stored) && stored.length > 0) {
      return stored.map((item, idx) => {
        const def = DEFAULT_FAQS[idx];
        return def && !item.qHi ? { ...def, ...item } : item;
      });
    }
    return DEFAULT_FAQS;
  });

  const [testimonials, setTestimonials] = useState(() => {
    const stored = readStoredJson(STORAGE_KEYS.testimonials, null);
    if (Array.isArray(stored) && stored.length > 0) {
      return stored.map((item, idx) => {
        const def = DEFAULT_TESTIMONIALS[idx];
        return def && !item.commentHi ? { ...def, ...item } : item;
      });
    }
    return DEFAULT_TESTIMONIALS;
  });

  const [applications, setApplications] = useState(() => {
    const stored = readStoredJson(STORAGE_KEYS.applications, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    return DEMO_APPLICATIONS;
  });

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedLoanType, setSelectedLoanType] = useState("personal");
  const [toast, setToast] = useState(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() =>
    typeof localStorage !== "undefined"
      ? localStorage.getItem(STORAGE_KEYS.adminAuth) === "true"
      : false,
  );

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(loanProducts));
  }, [loanProducts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.faqs, JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.testimonials,
      JSON.stringify(testimonials),
    );
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.applications,
      JSON.stringify(applications),
    );
  }, [applications]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEYS.applications && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          if (Array.isArray(parsed)) setApplications(parsed);
        } catch {
          // Ignore malformed cross-tab payloads.
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const getProductName = (product) =>
    product
      ? pickLang(lang, {
          mr: product.nameMr,
          hi: product.nameHi || product.nameEn,
          en: product.nameEn,
        })
      : pickLang(lang, {
          mr: "वैयक्तिक कर्ज",
          hi: "व्यक्तिगत ऋण",
          en: "Personal Loan",
        });

  const updateSiteSettings = (patch) => {
    setSiteSettings((prev) => ({ ...prev, ...patch }));
    showToast(
      pickLang(lang, {
        mr: "वेबसाईट सेटिंग्ज अपडेट केल्या!",
        hi: "वेबसाइट सेटिंग्स सफलतापूर्वक अपडेट हो गईं!",
        en: "Website settings updated successfully!",
      }),
    );
  };

  const addLoanProduct = (product) => {
    setLoanProducts((prev) => [...prev, product]);
    showToast(
      pickLang(lang, {
        mr: "नवीन कर्ज योजना जोडली गेली!",
        hi: "नई ऋण योजना सफलतापूर्वक जोड़ी गई!",
        en: "New loan product added successfully!",
      }),
    );
  };

  const updateLoanProduct = (id, patch) => {
    setLoanProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
    showToast(
      pickLang(lang, {
        mr: "कर्ज योजना अपडेट केली!",
        hi: "ऋण योजना सफलतापूर्वक अपडेट हो गई!",
        en: "Loan scheme updated successfully!",
      }),
    );
  };

  const deleteLoanProduct = (id) => {
    setLoanProducts((prev) => prev.filter((item) => item.id !== id));
    showToast(
      pickLang(lang, {
        mr: "कर्ज योजना हटवली गेली!",
        hi: "ऋण योजना हटा दी गई!",
        en: "Loan scheme deleted!",
      }),
    );
  };

  const addFaq = (faq) => {
    setFaqs((prev) => [...prev, faq]);
    showToast(
      pickLang(lang, {
        mr: "नवीन प्रश्नोत्तर जोडले गेले!",
        hi: "नया प्रश्न सफलतापूर्वक जोड़ा गया!",
        en: "New FAQ added successfully!",
      }),
    );
  };

  const updateFaq = (index, patch) => {
    setFaqs((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
    showToast(
      pickLang(lang, {
        mr: "प्रश्नोत्तर अपडेट केले!",
        hi: "प्रश्न सफलतापूर्वक अपडेट किया गया!",
        en: "FAQ updated successfully!",
      }),
    );
  };

  const deleteFaq = (index) => {
    setFaqs((prev) => prev.filter((_, idx) => idx !== index));
    showToast(
      pickLang(lang, {
        mr: "प्रश्नोत्तर हटवले गेले!",
        hi: "प्रश्न हटा दिया गया!",
        en: "FAQ deleted!",
      }),
    );
  };

  const addTestimonial = (review) => {
    setTestimonials((prev) => [review, ...prev]);
    showToast(
      pickLang(lang, {
        mr: "ग्राहकाचा अभिप्राय जोडला गेला!",
        hi: "ग्राहक समीक्षा सफलतापूर्वक जोड़ी गई!",
        en: "Customer review added successfully!",
      }),
    );
  };

  const updateTestimonial = (index, patch) => {
    setTestimonials((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
    showToast(
      pickLang(lang, {
        mr: "अभिप्राय अपडेट केला!",
        hi: "समीक्षा सफलतापूर्वक अपडेट की गई!",
        en: "Review updated successfully!",
      }),
    );
  };

  const deleteTestimonial = (index) => {
    setTestimonials((prev) => prev.filter((_, idx) => idx !== index));
    showToast(
      pickLang(lang, {
        mr: "अभिप्राय हटवला गेला!",
        hi: "समीक्षा हटा दी गई!",
        en: "Review deleted!",
      }),
    );
  };

  const openApplyModal = (loanType = "personal") => {
    setSelectedLoanType(loanType);
    setIsApplyModalOpen(true);
  };

  const closeApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  const submitApplication = (formData) => {
    const id = `ML-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const product = loanProducts.find((item) => item.id === formData.loanType);
    const rate = product ? parseFloat(product.rate) : 10.5;
    const monthlyEmi = calculateEmi(formData.amount, rate, formData.tenure);
    const record = {
      id,
      name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      city: formData.city,
      state: formData.state || "Maharashtra",
      aadhaar: formData.aadhaar,
      pan: (formData.pan || "ABCDE1234F").toUpperCase(),
      employment: formData.employment,
      company: formData.company || "स्वयंरोजगार / Self-employed",
      income: Number(formData.income),
      loanType: formData.loanType,
      loanName: getProductName(product),
      amount: Number(formData.amount),
      tenure: Number(formData.tenure),
      purpose: formData.purpose,
      status: "Pending",
      appliedDate: new Date().toISOString().split("T")[0],
      approvedAmount: 0,
      approvedRate: rate,
      monthlyEmi,
      disbursedDate: null,
      remarks: pickLang(lang, {
        mr: "तुमचा अर्ज यशस्वीरीत्या नोंदवला गेला आहे. कागदपत्रे प्राथमिक तपासणीसाठी पाठवली आहेत.",
        hi: "आपका आवेदन सफलतापूर्वक दर्ज हो गया है। दस्तावेज़ प्रारंभिक जांच के लिए भेजे गए हैं।",
        en: "Application received successfully. Documents are under initial verification.",
      }),
    };
    setApplications((prev) => [record, ...prev]);
    showToast(
      pickLang(lang, {
        mr: `अभिनंदन! अर्ज क्र. ${id} यशस्वीरीत्या सादर केला गेला.`,
        hi: `बधाई हो! आवेदन क्र. ${id} सफलतापूर्वक सबमिट हो गया।`,
        en: `Congratulations! Application ${id} submitted successfully.`,
      }),
    );
    return record;
  };

  const addApplicationByAdmin = (data) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const id = data.id || `ML-2026-${randomNum}`;
    const product = loanProducts.find((item) => item.id === data.loanType);
    const approvedRate = Number(
      data.approvedRate || (product ? parseFloat(product.rate) : 10.5),
    );
    const principal = Number(
      ((data.status === "Approved" || data.status === "Disbursed") &&
        data.approvedAmount) ||
        data.amount,
    );
    const monthlyEmi = calculateEmi(
      principal,
      approvedRate,
      Number(data.tenure),
    );
    const record = {
      id,
      name: data.name,
      mobile: data.mobile,
      email: data.email || "customer@example.com",
      city: data.city || "पुणे",
      state: data.state || "Maharashtra",
      aadhaar: data.aadhaar || "1234-5678-9012",
      pan: (data.pan || "ABCDE1234F").toUpperCase(),
      employment: data.employment || "Salaried",
      company: data.company || "स्वयंरोजगार",
      income: Number(data.income || 40000),
      loanType: data.loanType || "personal",
      loanName: getProductName(product),
      amount: Number(data.amount),
      tenure: Number(data.tenure || 36),
      purpose: data.purpose || "सामान्य गरज",
      status: data.status || "Pending",
      appliedDate: data.appliedDate || new Date().toISOString().split("T")[0],
      approvedAmount:
        data.status === "Approved" || data.status === "Disbursed"
          ? Number(data.approvedAmount || data.amount)
          : 0,
      approvedRate,
      monthlyEmi,
      disbursedDate:
        data.status === "Disbursed"
          ? data.disbursedDate || new Date().toISOString().split("T")[0]
          : null,
      remarks: data.remarks || "ॲडमिनद्वारे नवीन अर्ज प्रविष्ट करण्यात आला.",
    };
    setApplications((prev) => [record, ...prev]);
    showToast(
      pickLang(lang, {
        mr: `नवीन अर्ज ${id} यशस्वीरीत्या जोडला गेला!`,
        hi: `नया आवेदन ${id} सफलतापूर्वक जोड़ा गया!`,
        en: `New Application ${id} added successfully!`,
      }),
    );
    return record;
  };

  const updateApplication = (id, patch) => {
    setApplications((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, ...patch };
        const principal =
          ((next.status === "Approved" || next.status === "Disbursed") &&
            next.approvedAmount) ||
          next.amount;
        const rate = next.approvedRate || 10.5;
        next.monthlyEmi = calculateEmi(principal, rate, next.tenure);
        if (patch.loanType) {
          const product = loanProducts.find((p) => p.id === patch.loanType);
          if (product) {
            next.loanName = getProductName(product);
          }
        }
        return next;
      }),
    );
    showToast(
      pickLang(lang, {
        mr: "अर्ज यशस्वीरीत्या बदलला/अपडेट केला!",
        hi: "आवेदन सफलतापूर्वक अपडेट किया गया!",
        en: "Application updated successfully!",
      }),
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((item) => item.id !== id));
    showToast(
      pickLang(lang, {
        mr: "अर्ज हटवला गेला.",
        hi: "आवेदन हटा दिया गया।",
        en: "Application deleted.",
      }),
    );
  };

  const clearAllApplications = () => {
    setApplications([]);
    localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify([]));
    showToast(
      pickLang(lang, {
        mr: "सर्व डमी अर्ज यशस्वीरीत्या हटवले!",
        hi: "सभी डेमो आवेदन हटा दिए गए!",
        en: "All dummy applications removed!",
      }),
    );
  };

  const resetDemoData = () => {
    setApplications([]);
    setLoanProducts(DEFAULT_LOAN_PRODUCTS);
    setFaqs(DEFAULT_FAQS);
    setTestimonials(DEFAULT_TESTIMONIALS);
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify([]));
    localStorage.removeItem(STORAGE_KEYS.products);
    localStorage.removeItem(STORAGE_KEYS.faqs);
    localStorage.removeItem(STORAGE_KEYS.testimonials);
    localStorage.removeItem(STORAGE_KEYS.settings);
    showToast(
      pickLang(lang, {
        mr: "सर्व डमी डेटा काढून सिस्टीम स्वच्छ केली!",
        hi: "सभी डेमो डेटा सफलतापूर्वक साफ़ कर दिया गया!",
        en: "All dummy data removed cleanly!",
      }),
    );
  };

  const adminLogin = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    if (
      ["admin@mahaloan.com", "admin@loan.com", "admin"].includes(cleanEmail) &&
      ["admin", "admin123", "mahaloan", "mahaloan123", "123456"].includes(
        cleanPassword,
      )
    ) {
      setIsAdminAuthenticated(true);
      localStorage.setItem(STORAGE_KEYS.adminAuth, "true");
      showToast(
        pickLang(lang, {
          mr: "ॲडमिन लॉगिन यशस्वी! डॅशबोर्ड उघडत आहे...",
          hi: "एडमिन लॉगिन सफल! डैशबोर्ड खुल रहा है...",
          en: "Admin login successful! Welcome to Dashboard.",
        }),
      );
      return { success: true };
    }
    return {
      success: false,
      message: pickLang(lang, {
        mr: "अवैध ईमेल आयडी किंवा पासवर्ड! कृपया योग्य माहिती टाका.",
        hi: "अमान्य ईमेल आईडी या पासवर्ड! कृपया सही जानकारी दर्ज करें।",
        en: "Invalid Email ID or Password! Please check your credentials.",
      }),
    };
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem(STORAGE_KEYS.adminAuth);
    showToast(
      pickLang(lang, {
        mr: "ॲडमिन लॉगआउट यशस्वी झाले!",
        hi: "एडमिन लॉगआउट सफल रहा!",
        en: "Admin logged out successfully!",
      }),
    );
  };

  return (
    <LoanContext.Provider
      value={{
        lang,
        setLang,
        currentView,
        setCurrentView,
        isAdminAuthenticated,
        adminLogin,
        adminLogout,
        siteSettings,
        updateSiteSettings,
        loanProducts,
        addLoanProduct,
        updateLoanProduct,
        deleteLoanProduct,
        faqs,
        addFaq,
        updateFaq,
        deleteFaq,
        testimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        applications,
        isApplyModalOpen,
        openApplyModal,
        closeApplyModal,
        selectedLoanType,
        submitApplication,
        addApplicationByAdmin,
        updateApplication,
        deleteApplication,
        clearAllApplications,
        resetDemoData,
        calculateEmi,
        toast,
        showToast,
      }}
    >
      {children}
    </LoanContext.Provider>
  );
}

export function useLoan() {
  const ctx = useContext(LoanContext);
  if (!ctx) {
    throw new Error("useLoan must be used within a LoanProvider");
  }
  return ctx;
}
