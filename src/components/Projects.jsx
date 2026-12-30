import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { projects } from "../data/content.js";
import ClipDialog from "./ClipDialog.jsx";
import ExternalLink from "./ExternalLink.jsx";
import { ArrowUpRightIcon } from "./icons.jsx";
import ProjectClip from "./ProjectClip.jsx";
import RollingNumber from "./RollingNumber.jsx";
import Section from "./Section.jsx";
import Tile from "./Tile.jsx";

function Project({ project, onExpand }) {
  const { name, summary, details, highlights, users, tag, stack, site, code } = project;
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const reducedMotion = useReducedMotion();

  /* Hovering plays the clip until it has finished once. After that, only its button replays it.
     Touch screens and keyboards always use the button. */
  const onHover = (isOver) => (event) => {
    if (event.pointerType === "mouse" && !reducedMotion && !finished) setPlaying(isOver);
  };

  const onToggle = () => {
    setFinished(false);
    setPlaying(!playing);
  };

  const onEnded = () => {
    /* Ignore a clip that runs out while it's already fading back to the still. */
    if (!playing) return;
    setPlaying(false);
    setFinished(true);
  };

  return (
    <Tile
      className="flex flex-col overflow-hidden md:max-xl:last:col-span-2 lg:max-xl:last:grid lg:max-xl:last:grid-cols-2 lg:max-xl:last:[&>:first-child]:aspect-auto lg:max-xl:last:[&>:first-child]:h-full"
      onPointerEnter={onHover(true)}
      onPointerLeave={onHover(false)}
    >
      <ProjectClip
        project={project}
        playing={playing}
        finished={finished}
        onToggle={onToggle}
        onEnded={onEnded}
        onExpand={(frame) => {
          /* The large copy counts as watching it, so the clip doesn't start by itself after closing that. */
          setPlaying(false);
          setFinished(true);
          onExpand(frame);
        }}
      />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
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
          {tag && <p className="shrink-0 text-sm text-accent">{tag}</p>}
        </div>
        <p className="mt-1">{summary}</p>
        <p className="mt-4 text-[0.9375rem] text-muted">{details}</p>
        <ul className="mt-4 list-disc space-y-2.5 pl-4 text-[0.9375rem] leading-normal text-muted marker:text-line-strong">
          {highlights.map((highlight) => (
            <li key={highlight} className="pl-1">
              {highlight}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-5 pt-6">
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
  const [expanded, setExpanded] = useState(null);

  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Project key={project.name} project={project} onExpand={(frame) => setExpanded({ project, frame })} />
        ))}
      </div>
      {expanded && <ClipDialog {...expanded} onClose={() => setExpanded(null)} />}
    </Section>
  );
}
