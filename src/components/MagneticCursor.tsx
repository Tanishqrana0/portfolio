import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticCursorProps {
  mousePosition: { x: number; y: number };
}

const MagneticCursor: React.FC<MagneticCursorProps> = ({ mousePosition }) => {
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const handleMouseEnter = () => setCursorVariant('hover');
    const handleMouseLeave = () => setCursorVariant('default');

    const interactiveElements = document.querySelectorAll('button, a, .interactive');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
    },
    hover: {
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      scale: 2,
    },
  };

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-full pointer-events-none mix-blend-difference z-50 hidden md:block"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: 'tween', ease: 'backOut', duration: 0.3 }}
    />
  );
};

export default MagneticCursor;