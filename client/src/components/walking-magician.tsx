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
      {/* Illustrated Dennis walking through hallway */}
      <motion.div 
        className="relative"
        style={{
          transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.3))",
        }}
        animate={{
          y: [0, -4, 0, -4, 0],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg width="50" height="80" viewBox="0 0 50 80" xmlns="http://www.w3.org/2000/svg">
          {/* Head with skin tone */}
          <circle cx="25" cy="14" r="9" fill="#d4a574" />
          
          {/* Glasses */}
          <ellipse cx="21" cy="14" rx="3.5" ry="3" fill="none" stroke="#4a5568" strokeWidth="1.2" />
          <ellipse cx="29" cy="14" rx="3.5" ry="3" fill="none" stroke="#4a5568" strokeWidth="1.2" />
          <line x1="24.5" y1="14" x2="25.5" y2="14" stroke="#4a5568" strokeWidth="1.2" />
          
          {/* Hair */}
          <ellipse cx="25" cy="8" rx="9" ry="5" fill="#2d3748" />
          
          {/* Body - Blue casual shirt */}
          <rect x="16" y="23" width="18" height="28" rx="3" fill="#60a5fa" />
          
          {/* Collar */}
          <path d="M 20 23 L 25 28 L 30 23" fill="#3b82f6" />
          
          {/* Left arm with walking motion */}
          <motion.g
            animate={{
              rotate: [0, -20, 0, 20, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "15px 26px" }}
          >
            <rect x="10" y="26" width="6" height="20" rx="3" fill="#60a5fa" />
            <ellipse cx="13" cy="47" rx="3.5" ry="4" fill="#d4a574" />
          </motion.g>
          
          {/* Right arm with walking motion */}
          <motion.g
            animate={{
              rotate: [0, 20, 0, -20, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "35px 26px" }}
          >
            <rect x="34" y="26" width="6" height="20" rx="3" fill="#60a5fa" />
            <ellipse cx="37" cy="47" rx="3.5" ry="4" fill="#d4a574" />
          </motion.g>
          
          {/* Pants - darker */}
          <rect x="18" y="51" width="7" height="18" rx="2" fill="#374151" />
          <rect x="25" y="51" width="7" height="18" rx="2" fill="#374151" />
          
          {/* Left leg with walking motion */}
          <motion.g
            animate={{
              rotate: [0, 25, 0, -15, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "21.5px 51px" }}
          >
            <rect x="18" y="51" width="7" height="20" rx="2" fill="#374151" />
            <ellipse cx="21.5" cy="72" rx="4" ry="3" fill="#1f2937" />
          </motion.g>
          
          {/* Right leg with walking motion */}
          <motion.g
            animate={{
              rotate: [0, -15, 0, 25, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "28.5px 51px" }}
          >
            <rect x="25" y="51" width="7" height="20" rx="2" fill="#374151" />
            <ellipse cx="28.5" cy="72" rx="4" ry="3" fill="#1f2937" />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
