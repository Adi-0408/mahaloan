import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useScrollDirection } from "../../hooks/useScrollDirection.js";
import { formatINR } from "../../utils/finance.js";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
const SPRING_CONFIG = { stiffness: 150, damping: 24, mass: 0.45 };

/**
 * Bidirectional scroll reveal: animates upward on scroll down and reverses downward
 * when scrolling back up into view (`once: false`).
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  distance = 30,
  duration = 0.65,
  amount = 0.08,
}) {
  const reduceMotion = useReducedMotion();
  const scrollDirection = useScrollDirection();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      custom={scrollDirection}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount }}
      variants={{
        hidden: (dir) => ({
          opacity: 0,
          y: dir === "up" ? -distance : distance,
          scale: 0.985,
        }),
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration, delay, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Grid wrapper with clean layout spacing; individual cards animate via StaggerCard.
 */
export function StaggerGrid({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

/**
 * Bidirectional card entrance that re-triggers both when scrolling down and
 * in reverse when scrolling back up.
 */
export function StaggerCard({
  children,
  className = "",
  index = 0,
  distance = 32,
}) {
  const reduceMotion = useReducedMotion();
  const scrollDirection = useScrollDirection();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const staggerDelay = (index % 3) * 0.075;

  return (
    <motion.div
      custom={scrollDirection}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.08 }}
      variants={{
        hidden: (dir) => ({
          opacity: 0,
          y: dir === "up" ? -distance : distance,
          scale: 0.97,
        }),
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.6,
            delay: staggerDelay,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-linked scrubber for focal panels & feature blocks.
 * Smoothly enters on scroll down, locks crisp in view, and reverses identically on scroll up.
 */
export function ScrollFocusFrame({
  children,
  className = "",
  yRange = 36,
  minScale = 0.965,
}) {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);
  const y = useTransform(
    smoothProgress,
    [0, 0.24, 0.76, 1],
    [yRange, 0, 0, -yRange],
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.24, 0.76, 1],
    [minScale, 1, 1, minScale],
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.16, 0.84, 1],
    [0.5, 1, 1, 0.5],
  );

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={frameRef} className={className}>
      <motion.div style={{ y, scale, opacity }}>{children}</motion.div>
    </div>
  );
}

/**
 * Continuous parallax layer driven directly by scroll position in both directions.
 */
export function ScrollParallax({
  children,
  className = "",
  fromY = 24,
  toY = -24,
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);
  const y = useTransform(smoothProgress, [0, 1], [fromY, toY]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Nova-signature dual-layer roll-up CTA button with subtle tactile spring lift.
 */
export function RollButton({
  children,
  icon = null,
  className = "",
  type = "button",
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`nova-roll-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold transition-all duration-300 active:scale-[0.98] cursor-pointer ${className}`}
      {...rest}
    >
      <span className="nova-roll-wrap">
        <span className="nova-roll-default">{children}</span>
        <span className="nova-roll-hover" aria-hidden="true">
          {children}
        </span>
      </span>
      {icon && (
        <span className="inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
}

/**
 * Nova-signature dual-layer roll-up anchor link.
 */
export function RollLink({
  children,
  icon = null,
  className = "",
  href,
  ...rest
}) {
  return (
    <a
      href={href}
      className={`nova-roll-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold transition-all duration-300 active:scale-[0.98] cursor-pointer ${className}`}
      {...rest}
    >
      {icon && (
        <span className="inline-flex items-center transition-transform duration-300 group-hover:scale-110">
          {icon}
        </span>
      )}
      <span className="nova-roll-wrap">
        <span className="nova-roll-default">{children}</span>
        <span className="nova-roll-hover" aria-hidden="true">
          {children}
        </span>
      </span>
    </a>
  );
}

/**
 * Pointer-tracked warm editorial spotlight surface with restrained border warmth and lift.
 */
export function SpotlightCard({
  children,
  className = "",
  dark = false,
  ...rest
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handlePointerMove}
      className={`nova-spotlight ${dark ? "nova-spotlight-dark" : ""} ${className}`}
      {...rest}
    >
      <div className="nova-spotlight-glow" aria-hidden="true" />
      {children}
    </div>
  );
}

/**
 * Smoothly interpolates rupee values when calculator sliders change.
 */
export function AnimatedINR({ value, className = "" }) {
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    if (reduceMotion) {
      currentRef.current = value;
      setDisplayValue(value);
      return undefined;
    }

    const startValue = currentRef.current;
    const targetValue = Number(value) || 0;
    if (startValue === targetValue) return undefined;

    const duration = 260;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(
        startValue + (targetValue - startValue) * eased,
      );
      currentRef.current = nextValue;
      setDisplayValue(nextValue);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value, reduceMotion]);

  return (
    <span className={`tabular-nums ${className}`}>
      {formatINR(displayValue)}
    </span>
  );
}

/**
 * Tactile precision range slider with live active fill track.
 */
export function TactileSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  variant = "light",
  ariaLabel,
  className = "",
}) {
  const minNum = Number(min);
  const maxNum = Number(max);
  const valNum = Number(value);
  const percent =
    maxNum > minNum
      ? Math.min(100, Math.max(0, ((valNum - minNum) / (maxNum - minNum)) * 100))
      : 0;

  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={onChange}
      aria-label={ariaLabel}
      style={{ "--slider-pct": `${percent}%` }}
      className={`nova-slider ${
        variant === "dark" ? "nova-slider-dark" : "nova-slider-light"
      } ${className}`}
    />
  );
}
