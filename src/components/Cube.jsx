import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { PHASES } from "../lib/cube.js";

const START_DELAY_MS = 600;

/* The speedcubing tile. three.js is most of the JavaScript on this site, so it
   only loads once someone scrolls near the cube. */
export default function Cube({ title, text }) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const timeRef = useRef(null);
  const sceneRef = useRef(null);
  const isNear = useInView(canvasRef, { once: true, margin: "500px 0px" });
  const inView = useInView(canvasRef, { once: true, amount: 0.7 });
  const [status, setStatus] = useState("loading");
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(null);

  useEffect(() => {
    if (!isNear) return undefined;
    let cancelled = false;

    async function load() {
      try {
        const { createCubeScene } = await import("../lib/cubeScene.js");
        if (cancelled) return;
        sceneRef.current = createCubeScene(canvasRef.current, {
          reducedMotion,
          onTime: (ms) => {
            timeRef.current.textContent = (ms / 1000).toFixed(2);
          },
          onPhase: setPhase,
          onRunningChange: setRunning,
        });
        setStatus("ready");
      } catch {
        /* No WebGL, or the file didn't load. The text still makes sense alone. */
        if (!cancelled) setStatus("unavailable");
      }
    }

    load();
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [isNear, reducedMotion]);

  useEffect(() => {
    if (status !== "ready" || !inView || reducedMotion) return undefined;
    const timer = setTimeout(() => sceneRef.current?.start(), START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [status, inView, reducedMotion]);

  const isAvailable = status !== "unavailable";

  return (
    <div className={`grid h-full items-center gap-x-6 gap-y-4 ${isAvailable ? "md:grid-cols-[1fr_1.35fr]" : ""}`}>
      <div className="flex h-full flex-col">
        <h3 className="text-xl font-medium tracking-tight">{title}</h3>
        <p className="mt-1.5 text-muted">{text}</p>
        {isAvailable && (
          <div className="mt-auto pt-6">
            <Timer timeRef={timeRef} phase={phase} running={running} sceneRef={sceneRef} />
          </div>
        )}
      </div>
      {isAvailable && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A 3D Rubik's cube being solved. Drag to rotate it."
          className={`mx-auto block aspect-square w-full max-w-sm cursor-grab md:-m-5 md:w-[calc(100%+2.5rem)] md:max-w-none touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${
            status === "ready" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

function Timer({ timeRef, phase, running, sceneRef }) {
  return (
    <>
      <p ref={timeRef} aria-hidden="true" className="text-5xl leading-none font-medium tracking-tight tabular-nums">
        0.00
      </p>
      <ol aria-hidden="true" className="mt-3 flex gap-3.5 text-[0.9375rem]">
        {PHASES.map((name) => (
          <li key={name} className={`transition-colors duration-300 ${phase === name ? "text-accent" : "text-muted"}`}>
            {name}
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => (running ? sceneRef.current?.stop() : sceneRef.current?.start())}
        className="mt-5 min-w-28 cursor-pointer rounded-lg border border-line-strong px-4 py-2 transition-colors duration-200 hover:border-fg"
      >
        {running ? "Stop" : "Solve it"}
      </button>
    </>
  );
}
