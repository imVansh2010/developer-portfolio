import { useRef } from "react";
import { useInView } from "framer-motion";

const COLUMNS = 20;
const SIZE = 24;
const GAP_X = 6;
const GAP_Y = 11;

/* A person in a graduation cap, drawn in a 24 by 24 box: the cap, the face, then the shoulders. */
const STUDENT =
  "M12 .5 23.5 5.3 12 10.1.5 5.3zM6.6 9.4 12 11.7l5.4-2.3v1.1a5.4 5.4 0 0 1-10.8 0zM2 23.5c0-4.3 3.8-6.3 10-6.3s10 2 10 6.3z";

/* One icon per student, turning green one after another once they're on screen. */
export default function StudentIcons({ count }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const width = COLUMNS * (SIZE + GAP_X) - GAP_X;
  const height = Math.ceil(count / COLUMNS) * (SIZE + GAP_Y) - GAP_Y;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className={`student-icons ${inView ? "is-filled" : ""}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <g
          key={i}
          transform={`translate(${(i % COLUMNS) * (SIZE + GAP_X)} ${Math.floor(i / COLUMNS) * (SIZE + GAP_Y)})`}
        >
          <path d={STUDENT} style={{ "--i": i }} />
        </g>
      ))}
    </svg>
  );
}
