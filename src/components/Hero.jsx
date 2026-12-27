import { motion, useReducedMotion } from "framer-motion";
import { facts, profile } from "../data/content.js";
import { EASE_OUT, rise } from "../lib/motion.js";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

/* A word that slides up from behind its own bottom edge. */
function Word({ children }) {
  const reducedMotion = useReducedMotion();
  const slideUp = {
    hidden: { transform: `translateY(${reducedMotion ? "0%" : "110%"})` },
    visible: { transform: "translateY(0%)", transition: { duration: 0.75, ease: EASE_OUT } },
  };

  return (
    <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-top">
      <motion.span variants={slideUp} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const [first, last] = profile.name.split(" ");
  const fadeUp = rise("10px", 0.7, useReducedMotion());

  return (
    <motion.section
      id="home"
      variants={container}
      initial="hidden"
      animate="visible"
      className="grid gap-x-12 gap-y-8 pt-12 pb-2 sm:pt-16 lg:grid-cols-12 lg:items-center"
    >
      <div className="lg:col-span-7">
        <h1 className="text-[clamp(2.25rem,4.7vw,4rem)] leading-[1.08] font-medium tracking-[-0.035em]">
          <Word>Hey,</Word> <Word>I&apos;m</Word>{" "}
          <span className="text-accent">
            <Word>{first}</Word> <Word>{last}</Word>
          </span>
        </h1>
        <motion.p variants={fadeUp} className="mt-4 max-w-[42ch] text-xl leading-normal text-muted">
          {profile.intro}
        </motion.p>
      </div>
      <motion.div variants={fadeUp} className="tile p-5 sm:p-6 lg:col-span-5">
        <dl>
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-[6.5rem_1fr] border-t border-line py-2.5 first:border-t-0 first:pt-0 last:pb-0"
            >
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.section>
  );
}
