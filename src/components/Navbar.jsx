import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/content.js";

const LINKS = [
  { label: "Projects", id: "projects" },
  { label: "Academics", id: "academics" },
  { label: "Achievements", id: "achievements" },
  { label: "Hobbies", id: "hobbies" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [hovered, setHovered] = useState(null);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur-xl">
      <div className="shell flex h-14 items-center justify-between gap-6">
        <a href="#home" aria-label={`${profile.name}, back to top`} className="shrink-0 py-3 max-sm:hidden">
          <img src="/favicon.png" alt="" width="26" height="26" />
        </a>
        {/* The negative margins cancel the outer links' padding, so their text lines up with the page. */}
        <nav
          aria-label="Main"
          onPointerLeave={() => setHovered(null)}
          className="-mx-1 flex overflow-x-auto max-sm:w-[calc(100%+0.5rem)] max-sm:justify-between sm:-mx-3.5 [scrollbar-width:none]"
        >
          {LINKS.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(id)}
              className="relative shrink-0 px-1 py-3 text-[clamp(0.6875rem,3.3vw,0.8125rem)] text-muted transition-colors duration-200 hover:text-fg sm:px-3.5 sm:py-2.5 sm:text-[0.9375rem]"
            >
              <AnimatePresence>
                {hovered === id && (
                  <motion.span
                    layoutId="hovered-link"
                    className="absolute inset-x-0 inset-y-1 -z-10 rounded-lg bg-raised"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
              </AnimatePresence>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
