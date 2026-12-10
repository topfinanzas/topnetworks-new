"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Shared tuning: one place to keep every effect subtle and in step    */
/* ------------------------------------------------------------------ */

/** Travel in px for depth 1: desktop vs phones (≤600px). */
const TRAVEL_DESKTOP = 48;
const TRAVEL_MOBILE = 22;

/** Light spring so scroll-linked values glide instead of snapping. */
const SPRING = { stiffness: 140, damping: 28, mass: 0.4, restDelta: 0.001 };

const NARROW_QUERY = "(max-width: 600px)";

function subscribeNarrow(onChange: () => void): () => void {
  const mql = window.matchMedia(NARROW_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/** True on phone-width viewports; false during SSR. */
export function useIsNarrow(): boolean {
  return useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW_QUERY).matches,
    () => false,
  );
}

export function useTravel(): number {
  return useIsNarrow() ? TRAVEL_MOBILE : TRAVEL_DESKTOP;
}

/* ------------------------------------------------------------------ */
/*  <Parallax>: enters from below, drifts up and fades as it leaves     */
/* ------------------------------------------------------------------ */

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Relative depth: 1 = default, >1 travels further (feels closer). */
  depth?: number;
  /** Fade on the way out as well as on the way in. */
  fadeOut?: boolean;
  as?: "div" | "article" | "li";
}

export default function Parallax({
  children,
  className,
  style,
  depth = 1,
  fadeOut = true,
  as = "div",
}: ParallaxProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const travel = useTravel() * depth;

  // Entering: from the element's top touching the bottom of the viewport
  // until it has risen to 72% of the viewport height.
  const { scrollYProgress: enterRaw } = useScroll({
    target: ref,
    offset: ["start end", "start 0.72"],
  });
  // Leaving: from the element's bottom at 28% of the viewport until it is gone.
  const { scrollYProgress: exitRaw } = useScroll({
    target: ref,
    offset: ["end 0.28", "end start"],
  });
  const enter = useSpring(enterRaw, SPRING);
  const exit = useSpring(exitRaw, SPRING);

  const y = useTransform<number, number>([enter, exit], ([a, b]) => (1 - a) * travel - b * travel * 0.6);
  const opacity = useTransform<number, number>([enter, exit], ([a, b]) => {
    const inOpacity = Math.min(1, a * 2); // fully visible halfway through the entry
    const outOpacity = fadeOut ? 1 - b * 0.85 : 1;
    return Math.max(0, Math.min(inOpacity, outOpacity));
  });

  const Tag = motion[as];

  if (reduce) {
    return (
      <Tag ref={ref as never} className={className} style={style}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag ref={ref as never} className={className} style={{ ...style, y, opacity }}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero helper: layers drift at different speeds while the hero leaves */
/* ------------------------------------------------------------------ */

/**
 * Returns a translateY for a layer of the hero, driven by how far the hero
 * has scrolled out of view. `speed` is in px at full exit (negative = up).
 */
export function useLayerDrift(progress: MotionValue<number>, speed: number): MotionValue<number> {
  const narrow = useIsNarrow();
  const reduce = useReducedMotion();
  const factor = reduce ? 0 : narrow ? 0.45 : 1;
  return useTransform(progress, [0, 1], [0, speed * factor]);
}
