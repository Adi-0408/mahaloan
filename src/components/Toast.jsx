import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { useLoan } from "../context/LoanContext.jsx";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives.jsx";

export function Toast() {
  const { toast } = useLoan();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="fixed top-20 sm:top-24 inset-x-4 sm:inset-x-auto sm:right-5 z-50 sm:max-w-sm"
        >
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#171715] text-[#fbfaf7] shadow-[0_20px_40px_-14px_rgba(23,23,21,0.45)] border border-[#ae886b]/50 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-[#dfc4ad] shrink-0" />
            <span>{toast.message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
