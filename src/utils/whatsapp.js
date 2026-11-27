import { pickLang } from "./i18n.js";

export function isDesktopClient() {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  return !/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
}

export function buildApplicationWhatsAppMessage(application, lang) {
  if (!application) return "";
  const amount = Number(application.amount || 0).toLocaleString("en-IN");
  const emi = Number(application.monthlyEmi || 0).toLocaleString("en-IN");
  const income = Number(
    application.monthlyIncome || application.income || 0,
  ).toLocaleString("en-IN");
  const dateLocale = pickLang(lang, {
    mr: "mr-IN",
    hi: "hi-IN",
    en: "en-IN",
  });
  const dateStr = new Date().toLocaleDateString(dateLocale);
  const employmentLabel =
    application.employment === "Salaried" ||
    application.employmentType === "salaried"
      ? pickLang(lang, {
          mr: "वेतनधारक (Salaried)",
          hi: "वेतनभोगी (Salaried)",
          en: "Salaried",
        })
      : application.employment ||
        pickLang(lang, {
          mr: "स्वयंरोजगार (Business)",
          hi: "स्व-रोजगार (Business)",
          en: "Self-Employed",
        });

  if (lang === "mr") {
    return `*नवीन कर्ज अर्ज - महालोन फायनान्स (MahaLoan)*
━━━━━━━━━━━━━━━━━━━━
📌 *अर्ज क्रमांक (App ID):* ${application.id}
👤 *अर्जदार नाव:* ${application.name}
📱 *मोबाईल नंबर:* ${application.mobile}
📧 *ईमेल:* ${application.email || "उपलब्ध नाही"}
💰 *कर्ज योजना:* ${application.loanName}
💵 *मागणी केलेली रक्कम:* ₹${amount}
⏳ *परतफेड कालावधी:* ${application.tenure} महिने
📊 *अंदाजित मासिक EMI:* ₹${emi}/महिना
💼 *रोजगार प्रकार:* ${employmentLabel}
💵 *मासिक उत्पन्न:* ₹${income}
📍 *शहर / पत्ता:* ${application.city || "महाराष्ट्र"}
📅 *अर्ज तारीख:* ${dateStr}
━━━━━━━━━━━━━━━━━━━━
कृपया माझ्या अर्जाची पडताळणी करून पुढील कर्ज वाटप प्रक्रिया सुरू करावी. धन्यवाद!`;
  }

  if (lang === "hi") {
    return `*नया ऋण आवेदन - महालोन फाइनेंस (MahaLoan)*
━━━━━━━━━━━━━━━━━━━━
📌 *आवेदन क्रमांक (App ID):* ${application.id}
👤 *आवेदक का नाम:* ${application.name}
📱 *मोबाइल नंबर:* ${application.mobile}
📧 *ईमेल:* ${application.email || "उपलब्ध नहीं"}
💰 *ऋण योजना:* ${application.loanName}
💵 *मांगी गई राशि:* ₹${amount}
⏳ *भुगतान अवधि:* ${application.tenure} महीने
📊 *अनुमानित मासिक EMI:* ₹${emi}/माह
💼 *रोजगार प्रकार:* ${employmentLabel}
💵 *मासिक आय:* ₹${income}
📍 *शहर / पता:* ${application.city || "महाराष्ट्र"}
📅 *आवेदन तिथि:* ${dateStr}
━━━━━━━━━━━━━━━━━━━━
कृपया मेरे आवेदन की जांच करके आगे की ऋण प्रक्रिया प्रारंभ करें। धन्यवाद!`;
  }

  return `*New Loan Application - MahaLoan Finance*
━━━━━━━━━━━━━━━━━━━━
📌 *Application ID:* ${application.id}
👤 *Applicant Name:* ${application.name}
📱 *Mobile Number:* ${application.mobile}
📧 *Email:* ${application.email || "N/A"}
💰 *Loan Scheme:* ${application.loanName}
💵 *Requested Amount:* ₹${amount}
⏳ *Repayment Tenure:* ${application.tenure} Months
📊 *Est. Monthly EMI:* ₹${emi}/month
💼 *Employment:* ${employmentLabel}
💵 *Monthly Income:* ₹${income}
📍 *City / Address:* ${application.city || "Maharashtra"}
📅 *Date:* ${dateStr}
━━━━━━━━━━━━━━━━━━━━
Kindly review my loan application and initiate the verification process. Thank you!`;
}

export function buildApplicationWhatsAppUrl(
  application,
  lang,
  whatsappNumber = "918010061527",
  forceWeb = false,
) {
  if (!application) return "#";
  const phone = String(whatsappNumber || "918010061527").replace(/\D/g, "");
  const message = buildApplicationWhatsAppMessage(application, lang);
  const host =
    forceWeb || isDesktopClient()
      ? "https://web.whatsapp.com/send"
      : "https://api.whatsapp.com/send";
  return `${host}?phone=${phone}&text=${encodeURIComponent(message)}`;
}

export function buildInquiryWhatsAppUrl(
  { name, phone, loanType, message },
  lang,
  whatsappNumber = "918010061527",
) {
  const cleanNumber = String(whatsappNumber || "918010061527").replace(
    /\D/g,
    "",
  );
  const text = pickLang(lang, {
    mr: `*नवीन कर्ज चौकशी - महालोन फायनान्स (MahaLoan)*
━━━━━━━━━━━━━━━━━━━━
👤 *नाव:* ${name}
📱 *मोबाईल:* ${phone}
💰 *कर्ज योजना:* ${loanType}
💬 *संदेश:* ${message || "मला कर्ज अर्जाबाबत माहिती हवी आहे."}
━━━━━━━━━━━━━━━━━━━━
कृपया लवकरात लवकर संपर्क साधावा.`,
    hi: `*नई ऋण पूछताछ - महालोन फाइनेंस (MahaLoan)*
━━━━━━━━━━━━━━━━━━━━
👤 *नाम:* ${name}
📱 *मोबाइल:* ${phone}
💰 *ऋण योजना:* ${loanType}
💬 *संदेश:* ${message || "मुझे ऋण योजनाओं के बारे में जानकारी चाहिए।"}
━━━━━━━━━━━━━━━━━━━━
कृपया जल्द से जल्द संपर्क करें।`,
    en: `*New Loan Inquiry - MahaLoan Finance*
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${name}
📱 *Mobile:* ${phone}
💰 *Loan Scheme:* ${loanType}
💬 *Message:* ${message || "I would like to inquire about loan options."}
━━━━━━━━━━━━━━━━━━━━
Kindly contact me at the earliest.`,
  });

  const host = isDesktopClient()
    ? "https://web.whatsapp.com/send"
    : "https://api.whatsapp.com/send";
  return `${host}?phone=${cleanNumber}&text=${encodeURIComponent(text)}`;
}

export function openExternalUrl(url) {
  try {
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup || popup.closed || popup.closed === undefined) {
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }
  } catch (err) {
    console.log("WhatsApp open err", err);
  }
}
