import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function WalkingMagician() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition((prev) => {
        const maxX = window.innerWidth - 100;
        const maxY = window.innerHeight - 100;
        
        // Random movement
        const newX = Math.max(0, Math.min(maxX, prev.x + (Math.random() - 0.5) * 200));
        const newY = Math.max(0, Math.min(maxY, prev.y + (Math.random() - 0.5) * 200));
        
        // Update direction based on movement
        if (newX > prev.x) {
          setDirection("right");
        } else if (newX < prev.x) {
          setDirection("left");
        }
        
        return { x: newX, y: newY };
      });
    }, 3000);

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
        duration: 2.5,
        ease: "easeInOut",
      }}
      style={{
        transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
      }}
    >
      {/* Magician Character */}
      <div className="relative w-16 h-16">
        {/* Hat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3 bg-purple-900 rounded-t-full"></div>
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-6 bg-purple-900 rounded-sm"></div>
        
        {/* Head */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-200 rounded-full">
          {/* Eyes */}
          <div className="absolute top-3 left-2 w-1.5 h-1.5 bg-black rounded-full"></div>
          <div className="absolute top-3 right-2 w-1.5 h-1.5 bg-black rounded-full"></div>
          {/* Smile */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 border-b-2 border-black rounded-full"></div>
        </div>
        
        {/* Body (robe) */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-10 h-12 bg-purple-700 rounded-b-lg">
          {/* Stars on robe */}
          <div className="absolute top-2 left-2 text-yellow-300 text-xs">★</div>
          <div className="absolute top-4 right-2 text-yellow-300 text-xs">★</div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-yellow-300 text-xs">✨</div>
        </div>
        
        {/* Wand */}
        <motion.div
          className="absolute top-14 -right-2 w-8 h-1 bg-amber-800 origin-left"
          animate={{
            rotate: [0, -20, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
        </motion.div>
        
        {/* Magic sparkles */}
        <motion.div
          className="absolute -top-2 -right-4 text-yellow-300 text-xl"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✨
        </motion.div>
      </div>
    </motion.div>
  );
}
