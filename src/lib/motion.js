/* Shared timing for the entrance animations. */
export const EASE_OUT = [0.22, 1, 0.36, 1];

/* Fades in while sliding up from `offset`. It animates the whole `transform` string
   because Framer Motion can hand that to the browser's compositor, so it stays smooth
   while the page is busy. Its `y` shorthand can't. Reduced motion skips the slide. */
export function rise(offset, duration, reducedMotion) {
  return {
    hidden: { opacity: 0, transform: `translateY(${reducedMotion ? "0px" : offset})` },
    visible: { opacity: 1, transform: "translateY(0px)", transition: { duration, ease: EASE_OUT } },
  };
}
