"use client";

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[95] h-[2px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-left bg-primary"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
        }}
      />
    </div>
  );
}
