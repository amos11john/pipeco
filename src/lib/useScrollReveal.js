import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    threshold,
    once: true,
    margin: "-100px 0px"
  });

  return [ref, isInView];
};

export const useScrollPosition = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    threshold: 0,
    margin: "0px 0px -100% 0px"
  });

  return [ref, isInView];
};