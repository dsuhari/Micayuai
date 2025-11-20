import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import walkingSide from "@assets/generated_images/walking_man_transparent_background.png";
import walkingForward from "@assets/generated_images/man_walking_front_cutout.png";
import walkingAngle from "@assets/generated_images/walking_business_man_cutout.png";

export default function WalkingMagician() {
  // Walk through the hallway - moving left to right along a corridor path
  const [position, setPosition] = useState({ x: 10, y: 50 });
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [walkFrame, setWalkFrame] = useState(0);

  // Cycle through walking frames for realistic animation
  useEffect(() => {
    const frameInterval = setInterval(() => {
      setWalkFrame((prev) => (prev + 1) % 3);
    }, 400);
    return () => clearInterval(frameInterval);
  }, []);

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

  const walkingImages = [walkingSide, walkingAngle, walkingForward];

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
      {/* Photo-realistic walking person */}
      <motion.div 
        className="relative"
        style={{
          transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)",
          filter: "drop-shadow(0 6px 16px rgba(0,0,0,0.4))",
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
          src={walkingImages[walkFrame]}
          alt="Professional walking through office"
          className="h-32 w-auto object-contain"
          style={{
            mixBlendMode: "multiply",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
