import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function WalkingMagician() {
  // Position as percentage (0-100) of the room image
  const [position, setPosition] = useState({ x: 20, y: 30 });
  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition((prev) => {
        // Movement range in percentage (10% to 85% to keep within room bounds)
        const newX = Math.max(10, Math.min(85, prev.x + (Math.random() - 0.5) * 40));
        const newY = Math.max(15, Math.min(75, prev.y + (Math.random() - 0.5) * 40));
        
        // Update direction based on movement
        if (newX > prev.x) {
          setDirection("right");
        } else if (newX < prev.x) {
          setDirection("left");
        }
        
        return { x: newX, y: newY };
      });
    }, 3500);

    return () => clearInterval(moveInterval);
  }, []);

  return (
    <motion.div
      className="absolute z-40 pointer-events-none"
      animate={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
      }}
    >
      {/* Realistic Magician Character */}
      <div 
        className="relative text-5xl"
        style={{
          transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
        }}
      >
        {/* Using realistic wizard emoji */}
        <span>🧙‍♂️</span>
        
        {/* Animated wand with sparkles */}
        <motion.div
          className="absolute -right-2 top-3 text-2xl"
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
            x: [-15, -30, -45],
            y: [0, -8, -15],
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
            x: [-8, -20, -32],
            y: [4, 0, -4],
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
