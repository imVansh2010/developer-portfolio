import { motion } from "framer-motion";
import { about, profile } from "../data/content.js";

const EASE_OUT = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

const slideUp = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
};

/* A word that slides up from behind its own bottom edge. */
function Word({ children }) {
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
        <p className="text-lg leading-normal">{about.text}</p>
        <dl className="mt-4">
          {about.facts.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[6.5rem_1fr] border-t border-line py-2.5 last:pb-0">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.section>
  );
}
