import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import bookCover from "@assets/61seGzcu5JL._SY522__1750422315232.jpg";

export default function WalkingMagician() {
  // Book floating through the hallway
  const [position, setPosition] = useState({ x: 15, y: 35 });
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [showStars, setShowStars] = useState(false);

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition((prev) => {
        let newX = prev.x;
        let newY = prev.y;
        
        // Walk along hallway path (horizontal movement with slight vertical variation)
        // Adjusted boundaries to keep book fully visible within the image
        if (direction === "right") {
          newX = prev.x + 12;
          newY = 32 + Math.random() * 6; // Slight variation in hallway, higher position
          
          // Reached end of hallway, turn around (leave margin for book width)
          if (newX > 75) {
            setDirection("left");
            newX = 75;
          }
        } else {
          newX = prev.x - 12;
          newY = 32 + Math.random() * 6;
          
          // Reached start of hallway, turn around (leave margin for book width)
          if (newX < 15) {
            setDirection("right");
            newX = 15;
          }
        }
        
        return { x: newX, y: newY };
      });
    }, 2200);

    return () => clearInterval(moveInterval);
  }, [direction]);

  const handleBookClick = () => {
    // Show stars celebration animation
    setShowStars(true);
    
    // After animation, scroll to book section
    setTimeout(() => {
      const bookSection = document.getElementById('book');
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: 'smooth' });
      }
      setShowStars(false);
    }, 1500);
  };

  // Generate star burst positions
  const starPositions = [
    { angle: 0, distance: 150 },
    { angle: 45, distance: 120 },
    { angle: 90, distance: 140 },
    { angle: 135, distance: 130 },
    { angle: 180, distance: 150 },
    { angle: 225, distance: 120 },
    { angle: 270, distance: 140 },
    { angle: 315, distance: 130 },
  ];

  return (
    <>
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
        onClick={handleBookClick}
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

        {/* Celebration stars */}
        <AnimatePresence>
          {showStars && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {starPositions.map((star, index) => {
                const radians = (star.angle * Math.PI) / 180;
                const x = Math.cos(radians) * star.distance;
                const y = Math.sin(radians) * star.distance;
                
                return (
                  <motion.div
                    key={index}
                    className="absolute"
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{
                      x: x,
                      y: y,
                      scale: [0, 1.5, 1],
                      opacity: [1, 1, 0],
                      rotate: [0, 360],
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{
                      duration: 1.2,
                      ease: "easeOut",
                    }}
                  >
                    <Star
                      className="text-yellow-400 fill-yellow-400"
                      size={24}
                    />
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
