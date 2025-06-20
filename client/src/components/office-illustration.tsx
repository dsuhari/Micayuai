import { motion } from "framer-motion";

export default function OfficeIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full h-full flex items-center justify-center"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 600"
        className="max-w-2xl max-h-96"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Office Background */}
        <defs>
          <linearGradient id="officeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id="windowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bfdbfe" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        
        {/* Office Room */}
        <rect width="800" height="600" fill="url(#officeGradient)" />
        
        {/* Floor */}
        <rect x="0" y="450" width="800" height="150" fill="#64748b" opacity="0.1" />
        
        {/* Window */}
        <rect x="50" y="50" width="200" height="250" fill="url(#windowGradient)" rx="10" />
        <rect x="70" y="70" width="80" height="100" fill="#ffffff" opacity="0.3" />
        <rect x="170" y="70" width="60" height="100" fill="#ffffff" opacity="0.3" />
        <rect x="70" y="190" width="80" height="80" fill="#ffffff" opacity="0.3" />
        <rect x="170" y="190" width="60" height="80" fill="#ffffff" opacity="0.3" />
        
        {/* Desk */}
        <rect x="300" y="350" width="400" height="120" fill="#8b5cf6" rx="10" />
        <rect x="320" y="360" width="360" height="100" fill="#a78bfa" rx="5" />
        
        {/* Computer Monitor */}
        <rect x="420" y="280" width="160" height="100" fill="#1e293b" rx="5" />
        <rect x="430" y="290" width="140" height="80" fill="#0f172a" rx="3" />
        <rect x="440" y="300" width="120" height="60" fill="#3b82f6" rx="2" />
        
        {/* Monitor Stand */}
        <rect x="490" y="380" width="20" height="30" fill="#64748b" />
        <rect x="470" y="400" width="60" height="10" fill="#64748b" rx="5" />
        
        {/* Keyboard */}
        <rect x="400" y="420" width="200" height="30" fill="#374151" rx="5" />
        
        {/* Coffee Cup */}
        <circle cx="350" cy="400" r="15" fill="#ffffff" />
        <circle cx="350" cy="400" r="12" fill="#8b5cf6" />
        
        {/* Books */}
        <rect x="600" y="340" width="20" height="80" fill="#ef4444" />
        <rect x="625" y="345" width="20" height="75" fill="#22c55e" />
        <rect x="650" y="350" width="20" height="70" fill="#3b82f6" />
        
        {/* Dennis Suhari Figure */}
        <g id="dennisProfile">
          {/* Body */}
          <ellipse cx="500" cy="320" rx="40" ry="60" fill="#3b82f6" />
          
          {/* Head */}
          <circle cx="500" cy="220" r="35" fill="#fbbf24" />
          
          {/* Hair */}
          <path d="M 470 200 Q 500 180 530 200 Q 530 210 500 215 Q 470 210 470 200" fill="#374151" />
          
          {/* Eyes */}
          <circle cx="490" cy="215" r="3" fill="#1e293b" />
          <circle cx="510" cy="215" r="3" fill="#1e293b" />
          
          {/* Smile */}
          <path d="M 485 230 Q 500 240 515 230" stroke="#1e293b" strokeWidth="2" fill="none" />
          
          {/* Arms */}
          <ellipse cx="460" cy="280" rx="15" ry="30" fill="#fbbf24" transform="rotate(-20 460 280)" />
          <ellipse cx="540" cy="280" rx="15" ry="30" fill="#fbbf24" transform="rotate(20 540 280)" />
          
          {/* Hands pointing to screen */}
          <circle cx="445" cy="300" r="8" fill="#fbbf24" />
          <circle cx="555" cy="300" r="8" fill="#fbbf24" />
        </g>
        
        {/* Enterprise Architecture Diagram on Screen */}
        <g id="eaDiagram">
          <rect x="445" y="310" width="30" height="20" fill="#ffffff" opacity="0.8" />
          <rect x="485" y="310" width="30" height="20" fill="#ffffff" opacity="0.8" />
          <rect x="525" y="310" width="30" height="20" fill="#ffffff" opacity="0.8" />
          <line x1="460" y1="335" x2="500" y2="335" stroke="#ffffff" strokeWidth="2" />
          <line x1="500" y1="335" x2="540" y2="335" stroke="#ffffff" strokeWidth="2" />
          <rect x="485" y="340" width="30" height="15" fill="#ffffff" opacity="0.8" />
        </g>
        
        {/* Floating Elements */}
        <circle cx="150" cy="400" r="3" fill="#8b5cf6" opacity="0.6" />
        <circle cx="650" cy="200" r="4" fill="#3b82f6" opacity="0.4" />
        <circle cx="100" cy="350" r="2" fill="#ef4444" opacity="0.5" />
        
        {/* Text Elements */}
        <text x="400" y="550" fontFamily="Arial, sans-serif" fontSize="24" fill="#1e293b" textAnchor="middle">
          Enterprise Architecture Expert
        </text>
        <text x="400" y="580" fontFamily="Arial, sans-serif" fontSize="16" fill="#64748b" textAnchor="middle">
          Dennis Suhari - DatarcAde.ai
        </text>
      </svg>
    </motion.div>
  );
}