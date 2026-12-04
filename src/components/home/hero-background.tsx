"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue
} from "framer-motion";
import type { CSSProperties } from "react";

export function HeroBackground({ className, style }: { className: string; style?: CSSProperties }) {
  const { scrollY } = useScroll();
  const scrollOffset = useTransform(scrollY, [0, 640], ["0px", "-64px"]);
  const backgroundOffset = useSpring(scrollOffset, {
    stiffness: 100,
    damping: 22
  });
  const backgroundStyle: MotionStyle & {
    "--hero-background-offset": MotionValue<string>;
  } = { "--hero-background-offset": backgroundOffset };

  return (
    <motion.div
      className={`absolute inset-0 bg-cover bg-no-repeat lg:motion-safe:-bottom-16 lg:motion-safe:translate-y-[var(--hero-background-offset)] ${className}`}
      style={{ ...backgroundStyle, ...style }}
    />
  );
}
