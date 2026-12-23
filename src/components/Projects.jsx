import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { projects } from "../data/content.js";
import ExternalLink from "./ExternalLink.jsx";
import { ArrowUpRightIcon } from "./icons.jsx";
import ProjectClip from "./ProjectClip.jsx";
import RollingNumber from "./RollingNumber.jsx";
import Section from "./Section.jsx";
import Tile from "./Tile.jsx";

function Project({ project }) {
  const { name, summary, details, users, stack, site, code } = project;
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useReducedMotion();

  /* Hovering plays the clip. Touch screens and keyboards use its play button. */
  const onHover = (isOver) => (event) => {
    if (event.pointerType === "mouse" && !reducedMotion) setPlaying(isOver);
  };

  return (
    <Tile
      className="flex flex-col overflow-hidden md:max-lg:last:col-span-2 md:max-lg:last:grid md:max-lg:last:grid-cols-2 md:max-lg:last:[&>:first-child]:aspect-auto md:max-lg:last:[&>:first-child]:h-full"
      onPointerEnter={onHover(true)}
      onPointerLeave={onHover(false)}
    >
      <ProjectClip project={project} playing={playing} onToggle={() => setPlaying(!playing)} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-medium tracking-tight">{name}</h3>
          {users && (
            <p className="flex items-baseline gap-1.5">
              <span className="text-2xl leading-none font-medium tracking-tight text-accent">
                <RollingNumber value={users} />
              </span>
              students
            </p>
          )}
        </div>
        <p className="mt-1">{summary}</p>
        <p className="mt-2.5 text-[0.9375rem] text-muted">{details}</p>
        <div className="mt-auto flex items-center gap-5 pt-4">
          <ExternalLink
            href={site}
            className="group inline-flex shrink-0 items-center gap-1 py-1 text-accent transition-colors duration-200 hover:text-fg"
          >
            Try it<span className="sr-only">: {name}</span>
            <ArrowUpRightIcon
              size={16}
              className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </ExternalLink>
          <ExternalLink href={code} className="shrink-0 py-1 transition-colors duration-200 hover:text-accent">
            Code<span className="sr-only"> for {name}</span>
          </ExternalLink>
          <span className="ml-auto text-right text-sm leading-snug text-balance text-muted">{stack.join(", ")}</span>
        </div>
      </div>
    </Tile>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Project key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
