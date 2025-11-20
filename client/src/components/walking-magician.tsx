import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function WalkingMagician() {
  // Walk through the hallway - moving left to right along a corridor path
  const [position, setPosition] = useState({ x: 10, y: 50 });
  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition((prev) => {
        let newX = prev.x;
        let newY = prev.y;
        
        // Walk along hallway path (horizontal movement with slight vertical variation)
        if (direction === "right") {
          newX = prev.x + 15;
          newY = 45 + Math.random() * 15; // Slight variation in hallway
          
          // Reached end of hallway, turn around
          if (newX > 85) {
            setDirection("left");
            newX = 85;
          }
        } else {
          newX = prev.x - 15;
          newY = 45 + Math.random() * 15;
          
          // Reached start of hallway, turn around
          if (newX < 10) {
            setDirection("right");
            newX = 10;
          }
        }
        
        return { x: newX, y: newY };
      });
    }, 2500);

    return () => clearInterval(moveInterval);
  }, [direction]);

  return (
    <motion.div
      className="absolute z-40 pointer-events-none"
      animate={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      transition={{
        duration: 2.2,
        ease: "easeInOut",
      }}
    >
      {/* Gray character silhouette walking */}
      <div 
        className="relative"
        style={{
          transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
        }}
      >
        {/* Simple gray person figure */}
        <svg width="40" height="60" viewBox="0 0 40 60" xmlns="http://www.w3.org/2000/svg">
          {/* Head */}
          <circle cx="20" cy="12" r="8" fill="#6b7280" />
          
          {/* Body */}
          <rect x="14" y="20" width="12" height="20" rx="2" fill="#6b7280" />
          
          {/* Arms with walking motion */}
          <motion.rect
            x="8"
            y="22"
            width="5"
            height="16"
            rx="2"
            fill="#6b7280"
            animate={{
              rotate: [0, -15, 0, 15, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "50% 0%" }}
          />
          <motion.rect
            x="27"
            y="22"
            width="5"
            height="16"
            rx="2"
            fill="#6b7280"
            animate={{
              rotate: [0, 15, 0, -15, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "50% 0%" }}
          />
          
          {/* Legs with walking motion */}
          <motion.rect
            x="14"
            y="40"
            width="5"
            height="18"
            rx="2"
            fill="#6b7280"
            animate={{
              rotate: [0, 20, 0, -20, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "50% 0%" }}
          />
          <motion.rect
            x="21"
            y="40"
            width="5"
            height="18"
            rx="2"
            fill="#6b7280"
            animate={{
              rotate: [0, -20, 0, 20, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "50% 0%" }}
          />
        </svg>
      </div>
    </motion.div>
  );
}
