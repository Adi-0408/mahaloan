import { useEffect } from "react";

/**
 * Manages modal body scroll lock, Escape dismissal, Tab focus trapping,
 * and focus restoration on close.
 */
export function useDialogAccessibility(isOpen, onClose, dialogRef) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const modal = dialogRef.current;
    if (!modal) return undefined;

    const previousFocus = document.activeElement;
    const getControls = () =>
      Array.from(
        modal.querySelectorAll("button,a,input,select,textarea"),
      ).filter((el) => !el.disabled && el.getClientRects().length > 0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getControls()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "Tab") {
        const controls = getControls();
        if (controls.length === 0) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose, dialogRef]);
}
