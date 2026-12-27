import React from 'react';
import { motion } from 'motion/react';

interface AAMonogramProps {
  className?: string;
  size?: number;
  animated?: boolean;
  drawOnMount?: boolean;
}

export const AAMonogram: React.FC<AAMonogramProps> = ({
  className = '',
  size = 36,
  animated = true,
  drawOnMount = false,
}) => {
  const pathTransition = {
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aryan Acharya Monogram"
      whileHover={animated ? { scale: 1.06 } : undefined}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        className="fill-bg-surface stroke-line-strong"
        strokeWidth="1.5"
        initial={drawOnMount ? { opacity: 0.2, scale: 0.94 } : undefined}
        animate={drawOnMount ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Left A */}
      <motion.path
        d="M14 45.5L24.5 18.5L35 45.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={drawOnMount ? { strokeDasharray: 80, strokeDashoffset: 80 } : undefined}
        animate={drawOnMount ? { strokeDashoffset: 0 } : undefined}
        transition={{ ...pathTransition, delay: drawOnMount ? 0.12 : 0 }}
      />
      <motion.path
        d="M18.4 36.2H30.6"
        stroke="var(--color-accent)"
        strokeWidth="2.9"
        strokeLinecap="round"
        initial={drawOnMount ? { strokeDasharray: 20, strokeDashoffset: 20 } : undefined}
        animate={drawOnMount ? { strokeDashoffset: 0 } : undefined}
        transition={{ duration: 0.45, delay: drawOnMount ? 0.48 : 0 }}
      />
      {/* Right A */}
      <motion.path
        d="M29 45.5L39.5 18.5L50 45.5"
        stroke="var(--color-accent-secondary)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={drawOnMount ? { strokeDasharray: 80, strokeDashoffset: 80 } : undefined}
        animate={drawOnMount ? { strokeDashoffset: 0 } : undefined}
        transition={{ ...pathTransition, delay: drawOnMount ? 0.26 : 0 }}
      />
      <motion.path
        d="M33.4 36.2H45.6"
        stroke="currentColor"
        strokeWidth="2.9"
        strokeLinecap="round"
        initial={drawOnMount ? { strokeDasharray: 20, strokeDashoffset: 20 } : undefined}
        animate={drawOnMount ? { strokeDashoffset: 0 } : undefined}
        transition={{ duration: 0.45, delay: drawOnMount ? 0.62 : 0 }}
      />
    </motion.svg>
  );
};
