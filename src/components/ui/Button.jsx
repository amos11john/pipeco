import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed [&:not(.custom-colors)]';
  
  const variants = {
    primary: '[&:not(.custom-colors)]:bg-blue-600 [&:not(.custom-colors)]:text-white hover:bg-blue-700 focus:ring-blue-500 shadow-md hover:shadow-lg',
    secondary: '[&:not(.custom-colors)]:bg-slate-600 [&:not(.custom-colors)]:text-white hover:bg-slate-700 focus:ring-slate-500 shadow-md hover:shadow-lg',
    outline: '[&:not(.custom-colors)]:border-2 [&:not(.custom-colors)]:border-blue-600 [&:not(.custom-colors)]:text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-500',
    ghost: '[&:not(.custom-colors)]:text-slate-700 hover:bg-slate-100 focus:ring-slate-500'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;