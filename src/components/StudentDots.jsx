import { useRef } from "react";
import { useInView } from "framer-motion";

/* One dot per student, filled in one after another once they're on screen. */
export default function StudentDots({ count }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} aria-hidden="true" className={`student-dots ${inView ? "is-filled" : ""}`}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ "--i": i }} />
      ))}
    </div>
  );
}
