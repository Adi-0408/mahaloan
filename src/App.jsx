import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { LoanProvider, useLoan } from "./context/LoanContext.jsx";
import { useSmoothScroll } from "./hooks/useSmoothScroll.js";
import { EDITORIAL_EASE } from "./components/motion/MotionPrimitives.jsx";
import { ApplyModal } from "./components/ApplyModal.jsx";
import { BenefitsSection } from "./components/BenefitsSection.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { EligibilitySection } from "./components/EligibilitySection.jsx";
import { EmiCalculatorSection } from "./components/EmiCalculatorSection.jsx";
import { FaqSection } from "./components/FaqSection.jsx";
import { FloatingWidgets } from "./components/FloatingWidgets.jsx";
import { Footer } from "./components/Footer.jsx";
import { Header } from "./components/Header.jsx";
import { HeroSection } from "./components/HeroSection.jsx";
import { LoanProductsSection } from "./components/LoanProductsSection.jsx";
import { OpeningLoader } from "./components/OpeningLoader.jsx";
import { ProcessSection } from "./components/ProcessSection.jsx";
import { TestimonialsSection } from "./components/TestimonialsSection.jsx";
import { Toast } from "./components/Toast.jsx";

function MahaLoanShell() {
  const { isApplyModalOpen } = useLoan();
  const [introMounted, setIntroMounted] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  useSmoothScroll(isApplyModalOpen);

  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#171715] flex flex-col font-sans selection:bg-[#ae886b] selection:text-white">
      {introMounted && (
        <OpeningLoader
          onStartExit={() => setIntroLeaving(true)}
          onFinished={() => setIntroMounted(false)}
        />
      )}
      <Toast />
      <Header />
      <motion.main
        initial={false}
        animate={
          introLeaving || !introMounted
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0.9, scale: 0.992, y: 12 }
        }
        transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
        className="flex-1"
      >
        <HeroSection />
        <LoanProductsSection />
        <EmiCalculatorSection />
        <EligibilitySection />
        <ProcessSection />
        <BenefitsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </motion.main>
      <Footer />
      <ApplyModal />
      <FloatingWidgets />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LoanProvider>
        <MahaLoanShell />
      </LoanProvider>
    </MotionConfig>
  );
}

export default App;
