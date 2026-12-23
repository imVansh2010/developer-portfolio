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
        {/* On narrow phones the links scroll sideways. */}
        <nav
          aria-label="Main"
          onPointerLeave={() => setHovered(null)}
          className="-mx-3 flex overflow-x-auto max-sm:w-[calc(100%+1.5rem)] max-sm:justify-between [scrollbar-width:none]"
        >
          {LINKS.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(id)}
              className="relative shrink-0 px-1.5 py-3 text-[0.8125rem] text-muted transition-colors duration-200 hover:text-fg sm:px-3.5 sm:py-2.5 sm:text-[0.9375rem]"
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
