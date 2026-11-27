import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives.jsx";

/**
 * Custom accessible dropdown matching the Nova warm editorial design system.
 */
export function NovaSelect({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Select...",
  ariaLabel,
  hasError = false,
  className = "bg-white border-[#d9d4ca]",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  const selectedIndex = options.findIndex(
    (option) => String(option.value) === String(value),
  );
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const toggleOpen = () => {
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const scrollParent = buttonRef.current.closest(
        '[role="dialog"] .overflow-y-auto',
      );
      const bottomLimit = scrollParent
        ? scrollParent.getBoundingClientRect().bottom
        : window.innerHeight;
      const topLimit = scrollParent
        ? scrollParent.getBoundingClientRect().top
        : 0;
      const spaceBelow = bottomLimit - rect.bottom;
      const spaceAbove = rect.top - topLimit;
      setOpenUpward(spaceBelow < 220 && spaceAbove > spaceBelow);
      setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
    }
    setIsOpen((prev) => !prev);
  };

  const selectOption = (option) => {
    onChange(option.value);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (!isOpen) {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        toggleOpen();
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.nativeEvent.stopPropagation();
      setIsOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === "Tab") {
      setIsOpen(false);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev < options.length - 1 ? prev + 1 : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : options.length - 1,
      );
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const target = options[highlightedIndex];
      if (target) selectOption(target);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        data-name={name}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-sm font-semibold text-[#171715] flex items-center justify-between gap-2 text-left transition-colors cursor-pointer hover:border-[#ae886b] ${
          hasError ? "border-red-500 bg-red-50" : className
        }`}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#896347] shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            role="listbox"
            data-lenis-prevent
            initial={{ opacity: 0, y: openUpward ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUpward ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
            className={`absolute left-0 right-0 z-50 max-h-56 overflow-y-auto rounded-2xl border border-[#dfd5c7] bg-[#fffdfa] p-1.5 shadow-[0_20px_48px_-14px_rgba(23,23,21,0.28)] ${
              openUpward ? "bottom-full mb-1.5" : "top-full mt-1.5"
            }`}
          >
            {options.map((option, index) => {
              const isSelected = String(option.value) === String(value);
              const isHighlighted = index === highlightedIndex;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectOption(option)}
                  className={`px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-[#f4ece2] text-[#171715] font-bold"
                      : isHighlighted
                        ? "bg-[#f7f4ee] text-[#171715] font-medium"
                        : "text-[#32322e] font-medium hover:bg-[#f7f4ee]"
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-[#896347] shrink-0" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
