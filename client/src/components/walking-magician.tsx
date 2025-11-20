import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function WalkingMagician() {
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition((prev) => {
        // Get full page dimensions including scroll
        const maxX = Math.max(document.documentElement.scrollWidth, window.innerWidth) - 80;
        const maxY = Math.max(document.documentElement.scrollHeight, window.innerHeight) - 80;
        
        // More dramatic random movement covering the whole page
        const newX = Math.max(20, Math.min(maxX, prev.x + (Math.random() - 0.5) * 400));
        const newY = Math.max(20, Math.min(maxY, prev.y + (Math.random() - 0.5) * 400));
        
        // Update direction based on movement
        if (newX > prev.x) {
          setDirection("right");
        } else if (newX < prev.x) {
          setDirection("left");
        }
        
        return { x: newX, y: newY };
      });
    }, 4000);

    return () => clearInterval(moveInterval);
  }, []);

  return (
    <motion.div
      className="fixed z-50 pointer-events-none"
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        duration: 3.5,
        ease: "linear",
      }}
    >
      {/* Realistic Magician Character */}
      <div 
        className="relative text-6xl"
        style={{
          transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
        }}
      >
        {/* Using realistic wizard emoji */}
        <span>🧙‍♂️</span>
        
        {/* Animated wand with sparkles */}
        <motion.div
          className="absolute -right-2 top-4 text-2xl"
          animate={{
            rotate: [0, -15, 15, 0],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✨
        </motion.div>
        
        {/* Trailing magic sparkles */}
        <motion.div
          className="absolute left-1/2 top-1/2 text-xl"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
            x: [-20, -40, -60],
            y: [0, -10, -20],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          ⭐
        </motion.div>
        
        <motion.div
          className="absolute left-1/2 top-1/2 text-lg"
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0.3, 1, 0.3],
            x: [-10, -25, -40],
            y: [5, 0, -5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.3,
          }}
        >
          💫
        </motion.div>
      </div>
    </motion.div>
  );
}
