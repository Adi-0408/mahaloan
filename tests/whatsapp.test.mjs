import test from "node:test";
import assert from "node:assert/strict";
import {
  buildApplicationWhatsAppMessage,
  buildApplicationWhatsAppUrl,
  buildInquiryWhatsAppUrl,
} from "../src/utils/whatsapp.js";

test("builds bilingual WhatsApp application message and URL", () => {
  const sampleApp = {
    id: "ML-2026-9999",
    name: "Sachin Kadam",
    mobile: "9822451029",
    email: "sachin@example.com",
    loanName: "Personal Loan",
    amount: 500000,
    tenure: 36,
    monthlyEmi: 16251,
    employment: "Salaried",
    income: 50000,
    city: "Pune",
  };

  const enMsg = buildApplicationWhatsAppMessage(sampleApp, "en");
  assert.match(enMsg, /ML-2026-9999/);
  assert.match(enMsg, /₹5,00,000/);

  const webUrl = buildApplicationWhatsAppUrl(
    sampleApp,
    "en",
    "+91 80100 61527",
    true,
  );
  assert.ok(
    webUrl.startsWith(
      "https://web.whatsapp.com/send?phone=918010061527&text=",
    ),
  );
});

test("builds inquiry WhatsApp URL with sanitized phone number", () => {
  const url = buildInquiryWhatsAppUrl(
    {
      name: "Test User",
      phone: "9876543210",
      loanType: "home",
      message: "Need info",
    },
    "en",
    "+91 80100-61527",
  );
  assert.ok(url.includes("phone=918010061527"));
  assert.ok(url.includes("Need%20info"));
});

test("preserves custom employment type in WhatsApp application message", () => {
  const farmerApp = {
    id: "ML-2026-8888",
    name: "Sunil Patil",
    mobile: "9423187654",
    loanName: "Kisan Loan",
    amount: 500000,
    tenure: 48,
    monthlyEmi: 11970,
    employment: "Farmer",
    income: 38000,
    city: "Kolhapur",
  };

  const enMsg = buildApplicationWhatsAppMessage(farmerApp, "en");
  assert.match(enMsg, /Farmer/);

  const hiMsg = buildApplicationWhatsAppMessage(farmerApp, "hi");
  assert.match(hiMsg, /नया ऋण आवेदन - महालोन फाइनेंस/);
  assert.match(hiMsg, /ML-2026-8888/);
});
