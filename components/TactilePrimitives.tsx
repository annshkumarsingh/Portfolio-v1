"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_SOFT = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/**
 * Hairline scroll progress bar pinned to the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 inset-x-0 h-[2px] z-[60] bg-[var(--accent)] pointer-events-none"
    />
  );
}

/**
 * Cursor-tracking subtle spotlight card (Raycast/Linear aesthetic).
 * Uses motion values directly so hovering causes zero React re-renders.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(var(--accent-rgb), 0.11)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const opacity = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    opacity.set(1);
  };

  const handleMouseLeave = () => {
    opacity.set(0);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 68%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background, opacity }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Magnetic hover pull wrapper for high-intent buttons and interactive pills.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_SNAPPY);
  const springY = useSpring(y, SPRING_SNAPPY);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Count-up numeric metric with click-to-replay fidget behavior.
 */
export function AnimatedCounter({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const match = value.match(/^([^0-9]*)([0-9,]+(?:\.[0-9]+)?)(.*)$/);
  const [display, setDisplay] = useState(value);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!isInView || !match) return;
    const [, prefix, rawNum, suffix] = match;
    const hasComma = rawNum.includes(",");
    const target = Number(rawNum.replace(/,/g, ""));
    const decimals = rawNum.includes(".") ? rawNum.split(".")[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const formatted = hasComma
          ? Math.round(latest).toLocaleString("en-US")
          : decimals > 0
            ? latest.toFixed(decimals)
            : String(Math.round(latest));
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
      onComplete: () => setDisplay(value),
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, value, replayKey]);

  return (
    <span
      ref={ref}
      onClick={() => setReplayKey((k) => k + 1)}
      title="Click to replay metric"
      className={`cursor-pointer select-none tabular-nums ${className}`}
    >
      {display}
    </span>
  );
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-.";

/**
 * Crisp hover scramble micro-interaction for mono labels.
 */
export function ScrambleLabel({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [output, setOutput] = useState(text);
  const frameRef = useRef<number | null>(null);

  const trigger = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    let iteration = 0;
    const step = () => {
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < iteration) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      setOutput(next);
      iteration += 0.6;
      if (iteration < text.length) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setOutput(text);
      }
    };
    frameRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <span onMouseEnter={trigger} className={className}>
      {output}
    </span>
  );
}
