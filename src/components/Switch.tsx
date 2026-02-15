'use client';

import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { useSwitchStore } from '@/store/useSwitchStore';
import useSwitchSound from '@/hooks/useSound';
import { useEffect } from 'react';

export default function Switch() {
  const { isOn, toggle } = useSwitchStore();
  const { playClick } = useSwitchSound();

  const handleToggle = () => {
    toggle();
    playClick(!isOn);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10); // Light tap
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* The Track */}
      <motion.div
        className={clsx(
          "w-64 h-32 rounded-full p-2 cursor-pointer shadow-inner transition-colors duration-500",
          isOn ? "bg-emerald-300" : "bg-slate-200"
        )}
        onClick={handleToggle}
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
      >
        {/* The Handle */}
        <motion.div
          className="w-28 h-28 bg-white rounded-full shadow-lg flex items-center justify-center relative backdrop-blur-sm"
          layout
          initial={false}
          animate={{
            x: isOn ? "100%" : "0%",
            rotate: isOn ? 360 : 0,
            scale: isOn ? 1.1 : 1
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95, width: 130 }} // "Stretch" effect
        >
          {/* Face / Icon */}
          <motion.div 
            key={isOn ? "on" : "off"}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-4xl select-none"
          >
            {isOn ? '✨' : '💤'}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
