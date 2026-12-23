import { useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

/* This only keeps casual visitors out while the site is unfinished. The passcode
   ships in the JavaScript bundle, so don't rely on it to protect anything. */
const PASSCODE = "passvansh";

export default function PasscodeGate({ onUnlock }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const shake = useAnimationControls();

  function handleSubmit(event) {
    event.preventDefault();
    if (value.trim() === PASSCODE) {
      onUnlock();
      return;
    }
    setError(true);
    setValue("");
    shake.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.4 } });
  }

  return (
    <main className="shell flex min-h-svh items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <motion.div animate={shake}>
          <h1 className="text-[2rem] leading-tight font-medium tracking-tight sm:text-4xl">
            I&apos;m still working on this site
          </h1>
          <p className="mt-3 text-lg text-muted">If I gave you the passcode, you can take a look.</p>

          <form onSubmit={handleSubmit} className="mt-8">
            <label htmlFor="passcode" className="text-muted">
              Passcode
            </label>
            <div className="mt-2 flex gap-3">
              <input
                id="passcode"
                type="password"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setError(false);
                }}
                autoComplete="off"
                autoFocus
                aria-invalid={error}
                aria-describedby="passcode-error"
                className={`min-w-0 flex-1 rounded-md border bg-page px-3.5 py-2 ${
                  error ? "border-error" : "border-line-strong"
                }`}
              />
              <button
                type="submit"
                className="cursor-pointer rounded-md bg-fg px-5 py-2 font-medium text-page transition-colors duration-300 hover:bg-accent"
              >
                Enter
              </button>
            </div>
            <p id="passcode-error" role="alert" className="mt-3 min-h-7 text-error">
              {error ? "That's not the right passcode." : ""}
            </p>
          </form>
        </motion.div>
      </motion.div>
    </main>
  );
}
