// Apple-style spring animation utilities for framer-motion

// Reduced motion: simple fade instead of transform
export const reducedMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 },
};

export const spring = {
  // Critically damped — smooth, no overshoot (default for UI)
  default: { type: "spring" as const, damping: 25, stiffness: 300 },
  // Momentum — slight bounce for flicks/drags
  bounce: { type: "spring" as const, damping: 20, stiffness: 300 },
  // Snappy — quick response
  snappy: { type: "spring" as const, damping: 30, stiffness: 400 },
  // Gentle — slower, elegant
  gentle: { type: "spring" as const, damping: 20, stiffness: 150 },
};

// Button press scale
export const buttonPress = {
  tap: { scale: 0.97 },
  transition: spring.snappy,
};

// Card hover lift
export const cardHover = {
  rest: { y: 0, scale: 1, boxShadow: "0 4px 20px -4px rgba(0,0,0,0.1)" },
  hover: { y: -4, scale: 1.02, boxShadow: "0 20px 40px -12px rgba(0,0,0,0.15)" },
  tap: { y: 0, scale: 0.98 },
  transition: spring.default,
};

// Fade in up (for page elements)
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: spring.gentle,
};

// Stagger children
export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

// Scale from origin (for modals/popovers)
export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  transition: spring.snappy,
};

// Momentum projection (for flick gestures)
export function project(velocity: number, deceleration = 0.998): number {
  return (velocity / 1000) * deceleration / (1 - deceleration);
}

// Rubber-band effect at boundaries
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}
