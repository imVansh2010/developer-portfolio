import { motion, useReducedMotion } from "framer-motion";
import { rise } from "../lib/motion.js";

/* A bordered box inside a Section. */
export default function Tile({ className = "", children, ...props }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div variants={rise("16px", 0.45, reducedMotion)} className={`tile ${className}`} {...props}>
      {children}
    </motion.div>
  );
}
