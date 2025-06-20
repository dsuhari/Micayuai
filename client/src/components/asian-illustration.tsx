export default function AsianIllustration() {
  return (
    <svg
      width="600"
      height="400"
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      {/* High-quality gradients and patterns */}
      <defs>
        <linearGradient id="officeWallGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        
        <linearGradient id="floorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B7355" />
          <stop offset="100%" stopColor="#6B5B47" />
        </linearGradient>
        
        <linearGradient id="woodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D2B48C" />
          <stop offset="30%" stopColor="#C19A6B" />
          <stop offset="70%" stopColor="#A0522D" />
          <stop offset="100%" stopColor="#8B4513" />
        </linearGradient>
        
        <linearGradient id="screenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        
        <linearGradient id="bambooGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="50%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        
        <pattern id="tatami" patternUnits="userSpaceOnUse" width="40" height="40">
          <rect width="40" height="40" fill="#E6D3A3" />
          <rect x="2" y="2" width="36" height="36" fill="#DCC48E" stroke="#C4A972" strokeWidth="0.5" />
          <line x1="0" y1="20" x2="40" y2="20" stroke="#B8975A" strokeWidth="1" />
          <line x1="20" y1="0" x2="20" y2="40" stroke="#B8975A" strokeWidth="1" />
        </pattern>
        
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.3" />
        </filter>
      </defs>
      
      {/* Office background */}
      <rect width="600" height="400" fill="url(#officeWallGradient)" />
      
      {/* Floor with tatami pattern */}
      <rect x="0" y="320" width="600" height="80" fill="url(#tatami)" />
      
      {/* Main desk - traditional Japanese style */}
      <g transform="translate(150, 200)" filter="url(#shadow)">
        {/* Desk surface */}
        <rect x="0" y="40" width="300" height="80" fill="url(#woodGradient)" rx="4" />
        <rect x="4" y="44" width="292" height="72" fill="#DEB887" opacity="0.3" />
        
        {/* Desk legs */}
        <rect x="10" y="100" width="12" height="40" fill="url(#woodGradient)" />
        <rect x="278" y="100" width="12" height="40" fill="url(#woodGradient)" />
        <rect x="10" y="60" width="12" height="40" fill="url(#woodGradient)" />
        <rect x="278" y="60" width="12" height="40" fill="url(#woodGradient)" />
      </g>
      
      {/* Computer setup */}
      <g transform="translate(200, 120)">
        {/* Monitor */}
        <rect x="80" y="60" width="120" height="75" fill="#1F2937" rx="8" filter="url(#shadow)" />
        <rect x="85" y="65" width="110" height="65" fill="url(#screenGlow)" rx="4" />
        
        {/* Screen content - code/diagrams */}
        <rect x="90" y="70" width="100" height="55" fill="#0F172A" rx="2" />
        <line x1="95" y1="75" x2="140" y2="75" stroke="#10B981" strokeWidth="1" />
        <line x1="95" y1="80" x2="120" y2="80" stroke="#F59E0B" strokeWidth="1" />
        <line x1="95" y1="85" x2="160" y2="85" stroke="#60A5FA" strokeWidth="1" />
        <line x1="95" y1="90" x2="135" y2="90" stroke="#EF4444" strokeWidth="1" />
        
        {/* Monitor stand */}
        <rect x="135" y="135" width="30" height="20" fill="#374151" rx="4" />
        <rect x="120" y="150" width="60" height="8" fill="#6B7280" rx="4" />
        
        {/* Keyboard */}
        <rect x="60" y="170" width="160" height="40" fill="#F3F4F6" rx="6" filter="url(#shadow)" />
        <rect x="65" y="175" width="150" height="30" fill="#E5E7EB" rx="4" />
        
        {/* Keyboard keys */}
        <g fill="#9CA3AF">
          <rect x="70" y="180" width="8" height="6" rx="1" />
          <rect x="82" y="180" width="8" height="6" rx="1" />
          <rect x="94" y="180" width="8" height="6" rx="1" />
          <rect x="106" y="180" width="8" height="6" rx="1" />
          <rect x="118" y="180" width="8" height="6" rx="1" />
          <rect x="130" y="180" width="8" height="6" rx="1" />
          <rect x="142" y="180" width="8" height="6" rx="1" />
          <rect x="154" y="180" width="8" height="6" rx="1" />
          <rect x="166" y="180" width="8" height="6" rx="1" />
          <rect x="178" y="180" width="8" height="6" rx="1" />
          <rect x="190" y="180" width="8" height="6" rx="1" />
          <rect x="202" y="180" width="8" height="6" rx="1" />
        </g>
        
        {/* Mouse */}
        <ellipse cx="250" cy="185" rx="15" ry="20" fill="#F9FAFB" filter="url(#shadow)" />
        <ellipse cx="250" cy="185" rx="12" ry="17" fill="#E5E7EB" />
      </g>
      
      {/* Cherry blossom tree */}
      <g transform="translate(80, 100)">
        {/* Tree trunk */}
        <rect x="48" y="80" width="4" height="60" fill="#8B4513" />
        
        {/* Tree branches */}
        <path
          d="M50 90 Q40 85 35 80 M50 95 Q60 90 65 85 M50 100 Q45 95 40 90"
          stroke="#8B4513"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Cherry blossoms */}
        <circle cx="35" cy="80" r="3" fill="#F9A8D4" opacity="0.8" />
        <circle cx="37" cy="78" r="2" fill="#F9A8D4" />
        <circle cx="33" cy="82" r="2" fill="#F9A8D4" />
        
        <circle cx="65" cy="85" r="3" fill="#F9A8D4" opacity="0.8" />
        <circle cx="67" cy="83" r="2" fill="#F9A8D4" />
        <circle cx="63" cy="87" r="2" fill="#F9A8D4" />
        
        <circle cx="40" cy="90" r="2" fill="#F9A8D4" opacity="0.8" />
        <circle cx="42" cy="88" r="1.5" fill="#F9A8D4" />
        
        {/* Falling petals */}
        <circle cx="25" cy="95" r="1" fill="#F9A8D4" opacity="0.6" />
        <circle cx="70" cy="100" r="1" fill="#F9A8D4" opacity="0.6" />
        <circle cx="45" cy="105" r="1" fill="#F9A8D4" opacity="0.6" />
      </g>
      
      {/* Modern city elements with Asian architecture */}
      <g transform="translate(280, 140)">
        {/* Modern building with traditional elements */}
        <rect x="0" y="40" width="30" height="100" fill="#6B7280" />
        <rect x="35" y="60" width="25" height="80" fill="#4B5563" />
        <rect x="65" y="50" width="20" height="90" fill="#374151" />
        
        {/* Traditional roof elements on modern buildings */}
        <path
          d="M-5 40 Q15 35 35 40"
          stroke="#DC2626"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M30 60 Q47.5 55 65 60"
          stroke="#DC2626"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Windows */}
        <rect x="5" y="50" width="4" height="6" fill="#FCD34D" opacity="0.7" />
        <rect x="12" y="50" width="4" height="6" fill="#FCD34D" opacity="0.7" />
        <rect x="20" y="50" width="4" height="6" fill="#FCD34D" opacity="0.7" />
        
        <rect x="5" y="70" width="4" height="6" fill="#FCD34D" opacity="0.7" />
        <rect x="12" y="70" width="4" height="6" fill="#FCD34D" opacity="0.7" />
        <rect x="20" y="70" width="4" height="6" fill="#FCD34D" opacity="0.7" />
      </g>
      
      {/* Clouds */}
      <circle cx="320" cy="40" r="15" fill="white" opacity="0.8" />
      <circle cx="335" cy="40" r="12" fill="white" opacity="0.8" />
      <circle cx="325" cy="50" r="10" fill="white" opacity="0.8" />
      
      <circle cx="80" cy="30" r="12" fill="white" opacity="0.7" />
      <circle cx="92" cy="30" r="10" fill="white" opacity="0.7" />
      <circle cx="85" cy="38" r="8" fill="white" opacity="0.7" />
      
      {/* Traditional bridge */}
      <g transform="translate(50, 200)">
        <path
          d="M0 20 Q50 10 100 20"
          stroke="#8B4513"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M0 25 Q50 15 100 25"
          stroke="#A0522D"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Bridge pillars */}
        <rect x="20" y="20" width="2" height="15" fill="#8B4513" />
        <rect x="40" y="18" width="2" height="17" fill="#8B4513" />
        <rect x="60" y="18" width="2" height="17" fill="#8B4513" />
        <rect x="80" y="20" width="2" height="15" fill="#8B4513" />
      </g>
      
      {/* Water/river */}
      <path
        d="M0 230 Q100 225 200 230 T400 225 V300 H0 Z"
        fill="#3B82F6"
        opacity="0.3"
      />
      
      {/* Water ripples */}
      <path
        d="M50 240 Q70 238 90 240"
        stroke="#1D4ED8"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M150 245 Q170 243 190 245"
        stroke="#1D4ED8"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M280 242 Q300 240 320 242"
        stroke="#1D4ED8"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
    </svg>
  );
}