import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  padding = 'default',
  ...props 
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8'
  };

  const baseClasses = `bg-white rounded-xl shadow-sm border border-slate-200 ${paddingClasses[padding]} ${className}`;
  
  const hoverClasses = hover ? 'hover:shadow-md hover:border-slate-300' : '';

  return (
    <motion.div
      whileHover={hover ? { y: -2 } : {}}
      className={`${baseClasses} ${hoverClasses} transition-all duration-200`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;