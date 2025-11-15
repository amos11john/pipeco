import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../lib/useScrollReveal';

const Section = ({ 
  children, 
  className = '', 
  animate = true,
  delay = 0,
  ...props 
}) => {
  const [ref, isInView] = useScrollReveal();

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  if (!animate) {
    return (
      <section className={className} {...props}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
};

export default Section;