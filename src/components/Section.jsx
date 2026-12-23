import { motion } from "framer-motion";

/* A labeled block of the page. Its tiles rise into place the first time it
   scrolls into view, and light up when a navbar link jumps to it. */
export default function Section({ id, title, className = "", children }) {
  return (
    <motion.section
      id={id}
      className={`section flex flex-col ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ staggerChildren: 0.08 }}
    >
      <h2 className="mb-4 text-xl font-medium tracking-tight">{title}</h2>
      {children}
    </motion.section>
  );
}
