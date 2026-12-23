import { useEffect, useRef } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

const ARC = "M20 128 C34 -14 122 -22 138 56";
const DROP = "L138 158 Q128 126 118 158 Q112 144 106 158";
const DURATION = 1.7;

/* A shot that goes through the hoop and bounces. Plays whenever `run` changes. */
export default function BasketballShot({ run }) {
  const pathRef = useRef(null);
  const ballRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const path = pathRef.current;
    const length = path.getTotalLength();
    const moveBall = (progress) => {
      const { x, y } = path.getPointAtLength(length * progress);
      ballRef.current.setAttribute("transform", `translate(${x} ${y}) rotate(${progress * -420})`);
    };
    moveBall(0);
    if (!run || reducedMotion) return undefined;
    const controls = animate(0, 1, { duration: DURATION, ease: [0.3, 0.2, 0.7, 0.9], onUpdate: moveBall });
    return () => controls.stop();
  }, [run, reducedMotion]);

  return (
    <svg viewBox="0 0 180 170" fill="none" aria-hidden="true" className="w-full max-w-64 overflow-visible">
      <path d={ARC} className="stroke-line-strong" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
      <path ref={pathRef} d={`${ARC} ${DROP}`} />
      <path d="M2 168 H178 M166 168 V40 H157" className="stroke-line-strong" strokeWidth="1.5" />
      <path d="M156 16 V62" className="stroke-fg" strokeWidth="3" strokeLinecap="round" />
      <g ref={ballRef}>
        <circle r="10" className="fill-accent" />
        <path d="M-10 0 H10 M0 -10 V10 M-7 -7 Q-2 0 -7 7 M7 -7 Q2 0 7 7" className="stroke-page" strokeWidth="1.1" />
      </g>
      <motion.path
        key={run}
        d="M124 56 L129 82 H147 L152 56 M131 56 L142 82 M145 56 L134 82"
        className="stroke-muted"
        strokeWidth="1.3"
        strokeLinejoin="round"
        style={{ transformOrigin: "138px 56px", transformBox: "view-box" }}
        animate={run ? { scaleY: [1, 1, 1.25, 0.9, 1] } : undefined}
        transition={{ duration: DURATION, times: [0, 0.52, 0.62, 0.76, 0.9] }}
      />
      <path d="M122 56 H156" className="stroke-fg" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
