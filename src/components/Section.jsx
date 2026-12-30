import { motion } from "framer-motion";

/* A labeled block of the page. Its tiles rise into place as soon as any of it
   scrolls into view (a tall section on a phone may only peek in), and light up when a navbar link jumps to it. */
export default function Section({ id, title, className = "", children }) {
  return (
    <motion.section
      id={id}
      className={`section flex flex-col ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      transition={{ staggerChildren: 0.05 }}
    >
      <h2 className="mb-5 text-xl font-medium tracking-tight">{title}</h2>
      {children}
    </motion.section>
  );
}
