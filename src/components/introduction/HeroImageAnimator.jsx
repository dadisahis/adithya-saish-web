import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Crossfades through a list of hero images inside a fixed-size container
 * without causing layout or height shifts.
 */
function HeroImageAnimator({ images = [], alt = "Hero", intervalMs = 4000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [images.length, intervalMs]);

  if (images.length === 0) return null;

  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={currentIndex}
        src={images[currentIndex]}
        alt={alt}
        className="profile-img"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />
    </AnimatePresence>
  );
}

export default HeroImageAnimator;
