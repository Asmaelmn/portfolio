export const sectionMotion = {
  initial: { opacity: 0, y: 28, filter: 'blur(8px)', scale: 0.985 },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}
