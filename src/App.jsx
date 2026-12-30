import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Academics from "./components/Academics.jsx";
import Achievements from "./components/Achievements.jsx";
import Contact from "./components/Contact.jsx";
import Hero from "./components/Hero.jsx";
import Hobbies from "./components/Hobbies.jsx";
import Navbar from "./components/Navbar.jsx";
import PasscodeGate from "./components/PasscodeGate.jsx";
import Projects from "./components/Projects.jsx";
import { profile } from "./data/content.js";

/* Set this to true to put the site behind the passcode screen. */
const GATE_ENABLED = false;

const ROW = "grid grid-cols-1 gap-x-5 gap-y-16 lg:grid-cols-12";

export default function App() {
  const [unlocked, setUnlocked] = useState(!GATE_ENABLED);

  return (
    <MotionConfig reducedMotion="user">
      {unlocked ? (
        <>
          <Navbar />
          <main className="shell space-y-16 sm:space-y-20">
            <Hero />
            <Projects />
            <div className={ROW}>
              <Academics />
              <Achievements />
            </div>
            <div className={ROW}>
              <Hobbies />
              <Contact />
            </div>
          </main>
          <footer className="shell pt-12 pb-10 text-sm text-muted">
            © {new Date().getFullYear()} {profile.name}
          </footer>
        </>
      ) : (
        <PasscodeGate onUnlock={() => setUnlocked(true)} />
      )}
    </MotionConfig>
  );
}
