import React from 'react';
import { motion } from 'motion/react';


export const GlassCard = ({ children, className = "", hoverEffect = true }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={`relative overflow-hidden  rounded-xl sm:rounded-2xl border  bg-[#1b1d2a]  ${className}`}
    >
      {/* <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" /> */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
