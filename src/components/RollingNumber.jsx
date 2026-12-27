import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* A strip of digits from the target down to 0. It starts on the 0 and slides to
   the target, which sits at the strip's natural position. Ending with no offset
   keeps every digit on the same pixel row. */
function RollingDigit({ digit, isRolling, delay }) {
  const strip = Array.from({ length: digit + 1 }, (_, i) => digit - i);

  const reducedMotion = useReducedMotion();

  return (
    <span aria-hidden="true" className="h-[1em] overflow-hidden">
      <motion.span
        className="block"
        initial={{ transform: `translateY(${(-100 * digit) / strip.length}%)` }}
        animate={isRolling ? { transform: "translateY(0%)" } : undefined}
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 55, damping: 15, delay }}
      >
        {strip.map((value) => (
          <span key={value} className="block h-[1em]">
            {value}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/* Rolls each digit into place, like an odometer, once it's on screen. */
export default function RollingNumber({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });

  return (
    <span ref={ref} className="inline-flex leading-none tabular-nums">
      <span className="sr-only">{value}</span>
      {[...value].map((character, i) =>
        /\d/.test(character) ? (
          <RollingDigit key={i} digit={Number(character)} isRolling={inView} delay={0.15 + i * 0.09} />
        ) : (
          <span key={i} aria-hidden="true">
            {character}
          </span>
        ),
      )}
    </span>
  );
}
