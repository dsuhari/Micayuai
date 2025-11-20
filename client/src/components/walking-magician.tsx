import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import dennisImage from "@assets/250624_142711_3557_1752168398997.jpeg";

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
          newX = prev.x + 12;
          newY = 48 + Math.random() * 8; // Slight variation in hallway
          
          // Reached end of hallway, turn around
          if (newX > 85) {
            setDirection("left");
            newX = 85;
          }
        } else {
          newX = prev.x - 12;
          newY = 48 + Math.random() * 8;
          
          // Reached start of hallway, turn around
          if (newX < 10) {
            setDirection("right");
            newX = 10;
          }
        }
        
        return { x: newX, y: newY };
      });
    }, 2200);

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
        duration: 2,
        ease: "easeInOut",
      }}
    >
      {/* Realistic walking person - Dennis in casual wear */}
      <motion.div 
        className="relative"
        style={{
          transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))",
        }}
        animate={{
          y: [0, -3, 0, -3, 0],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img 
          src={dennisImage}
          alt="Dennis Suhari walking"
          className="h-24 w-auto object-contain rounded-lg"
          style={{
            imageRendering: "crisp-edges",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
