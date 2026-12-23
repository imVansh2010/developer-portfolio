import { motion } from "framer-motion";
import { aps, scores } from "../data/content.js";
import RollingNumber from "./RollingNumber.jsx";
import Section from "./Section.jsx";
import Tile from "./Tile.jsx";

const MAX_AP_SCORE = 5;

/* An AP score out of 5, filled in one dot at a time. */
function ScoreDots({ score, delay }) {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      {Array.from({ length: MAX_AP_SCORE }, (_, i) => (
        <span key={i} className="size-2.5 rounded-full bg-line">
          {i < score && (
            <motion.span
              className="block size-full rounded-full bg-accent"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 420, damping: 20, delay: delay + i * 0.07 }}
            />
          )}
        </span>
      ))}
    </span>
  );
}

export default function Academics() {
  return (
    <Section id="academics" title="Academics" className="lg:col-span-5">
      <Tile className="flex flex-1 flex-col p-5 sm:p-7">
        <dl className="grid grid-cols-2 gap-6">
          {scores.map(({ label, value, detail }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-muted">
                {label}
                {detail && <span className="block text-sm text-balance text-muted">{detail}</span>}
              </dt>
              <dd className="text-[clamp(3rem,5vw,4.5rem)] leading-none font-medium tracking-tight max-[22rem]:text-[2.5rem] sm:max-lg:text-7xl">
                <RollingNumber value={value} />
              </dd>
            </div>
          ))}
        </dl>
        <dl className="mt-7 flex flex-1 flex-col">
          {aps.map(({ name, score }, i) => (
            <div
              key={name}
              className="flex flex-1 items-center justify-between gap-4 border-t border-line py-3.5 last:pb-0"
            >
              <dt>{name}</dt>
              <dd className="flex shrink-0 items-center gap-3">
                {score ? (
                  <>
                    <ScoreDots score={score} delay={0.4 + i * 0.25} />
                    <span className="w-3 text-right font-medium tabular-nums">{score}</span>
                  </>
                ) : (
                  <span className="text-muted">Taking now</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Tile>
    </Section>
  );
}
