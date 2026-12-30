import { motion } from "framer-motion";
import { competitions, tutoring } from "../data/content.js";
import RollingNumber from "./RollingNumber.jsx";
import Section from "./Section.jsx";
import StudentIcons from "./StudentIcons.jsx";
import Tile from "./Tile.jsx";

const VIEWPORT = { once: true, amount: 1 };

function Year({ grade, result, detail, isLast, delay }) {
  return (
    <li className="relative pt-6">
      {!isLast && (
        <motion.span
          aria-hidden="true"
          className="absolute top-[5px] right-0 left-0 h-px origin-left bg-line-strong"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: delay + 0.15 }}
        />
      )}
      <motion.span
        aria-hidden="true"
        className={`absolute top-0 left-0 size-[11px] rounded-full ${isLast ? "bg-accent" : "bg-line-strong"}`}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ type: "spring", stiffness: 400, damping: 18, delay: isLast ? delay + 0.85 : delay }}
      />
      <p className="text-sm text-muted">{grade}</p>
      <p className="mt-0.5 pr-4 text-lg leading-snug font-medium">{result}</p>
      <p className="pr-4 text-muted">{detail}</p>
    </li>
  );
}

function Competition({ competition, delay }) {
  const { name, about, years } = competition;

  return (
    <div className="grid gap-x-6 gap-y-5 py-7 first:pt-0 last:pb-0 sm:grid-cols-[1fr_2.4fr]">
      <div>
        <h3 className="text-xl font-medium tracking-tight">{name}</h3>
        <p className="text-muted">{about}</p>
      </div>
      <ol className="grid grid-cols-2">
        {years.map((year, i) => (
          <Year key={year.grade} {...year} isLast={i === years.length - 1} delay={delay} />
        ))}
      </ol>
    </div>
  );
}

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements" className="lg:col-span-7">
      <div className="flex flex-1 flex-col gap-5">
        <Tile className="flex flex-1 flex-col justify-center divide-y divide-line px-5 py-6 sm:px-7 sm:py-8">
          {competitions.map((competition, i) => (
            <Competition key={competition.name} competition={competition} delay={0.2 + i * 0.3} />
          ))}
        </Tile>
        <Tile className="grid items-center gap-x-8 gap-y-6 px-5 py-6 sm:grid-cols-[1fr_1.5fr] sm:px-7 sm:py-8">
          <div>
            <h3 className="text-xl font-medium tracking-tight">Tutoring</h3>
            <p className="mt-3 flex text-6xl font-medium tracking-tight">
              <RollingNumber value={String(tutoring.students)} />
              <span className="leading-none">+</span>
            </p>
            <p className="mt-2.5 text-muted">{tutoring.text}</p>
          </div>
          <StudentIcons count={tutoring.students} />
        </Tile>
      </div>
    </Section>
  );
}
