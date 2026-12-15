import React from 'react';
import { motion } from 'framer-motion';

/**
 * Smooth vertical reveal wrapper.
 * Keeps high baseline opacity in SSR HTML so pre-rendered copy is immediately readable.
 */
export default function AnimatedReveal({
  children,
  delay = 0,
  className = '',
  y = 18,
}) {
  return (
    <motion.div
      initial={{ opacity: 0.98, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
