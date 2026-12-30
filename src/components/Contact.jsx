import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/content.js";
import ExternalLink from "./ExternalLink.jsx";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons.jsx";
import Section from "./Section.jsx";
import Tile from "./Tile.jsx";

const COPIED_MS = 1800;

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      /* The browser refused. The address is right there to select by hand. */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      className="relative -mr-3 ml-auto inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:bg-line hover:text-fg"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
          className={copied ? "text-accent" : ""}
        >
          {copied ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
        </motion.span>
      </AnimatePresence>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}

function ProfileLink({ href, icon, children }) {
  return (
    <ExternalLink
      href={href}
      className="group flex flex-1 items-center gap-3.5 border-t border-line py-4 transition-colors duration-200 hover:text-accent"
    >
      {icon}
      {children}
      <ArrowUpRightIcon
        size={18}
        className="ml-auto text-muted transition-[transform,color] duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
      />
    </ExternalLink>
  );
}

export default function Contact() {
  return (
    <Section id="contact" title="Contact" className="lg:col-span-4">
      <Tile className="flex flex-1 flex-col px-5 pt-6 pb-2 sm:px-7 sm:pt-8">
        <p className="pb-5 text-xl leading-normal">
          If you have a research opportunity or a project I could help with, send me an email.
        </p>
        <div className="flex flex-1 items-center gap-3.5 border-t border-line py-2">
          <MailIcon size={18} className="shrink-0" />
          <a
            href={`mailto:${profile.email}`}
            className="-mr-3 min-w-0 break-words text-accent max-[22rem]:text-sm transition-colors duration-200 hover:text-fg"
          >
            {profile.email}
          </a>
          <CopyButton text={profile.email} />
        </div>
        <ProfileLink href={profile.github} icon={<GitHubIcon size={18} />}>
          GitHub
        </ProfileLink>
        <ProfileLink href={profile.linkedin} icon={<LinkedInIcon size={18} />}>
          LinkedIn
        </ProfileLink>
      </Tile>
    </Section>
  );
}
