import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import bookCover from "@assets/61seGzcu5JL._SY522__1750422315232.jpg";

export default function WalkingMagician() {
  // Book floating through the hallway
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

  const scrollToBook = () => {
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className="absolute z-40 cursor-pointer"
      animate={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      transition={{
        duration: 2,
        ease: "easeInOut",
      }}
      onClick={scrollToBook}
      data-testid="floating-book"
    >
      {/* Floating book through hallway */}
      <motion.div 
        className="relative"
        style={{
          transform: direction === "left" ? "rotateY(180deg)" : "rotateY(0deg)",
          filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))",
        }}
        animate={{
          y: [0, -8, 0, -8, 0],
          rotateZ: [-2, 2, -2, 2, -2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.1,
          filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.4))",
        }}
      >
        <img 
          src={bookCover}
          alt="Enterprise Architektur entschlüsselt Book"
          className="h-36 w-auto object-contain rounded-sm"
        />
      </motion.div>
    </motion.div>
  );
}
