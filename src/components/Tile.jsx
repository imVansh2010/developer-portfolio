import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 20 } },
};

/* A bordered box inside a Section. */
export default function Tile({ className = "", children, ...props }) {
  return (
    <motion.div variants={variants} className={`tile ${className}`} {...props}>
      {children}
    </motion.div>
  );
}
