export default function AsianIllustration() {
  return (
    <svg
      width="400"
      height="300"
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      {/* Background gradient */}
      <defs>
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6B7280" />
          <stop offset="100%" stopColor="#374151" />
        </linearGradient>
        <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>
      
      {/* Sky background */}
      <rect width="400" height="300" fill="url(#skyGradient)" />
      
      {/* Mountains in background */}
      <path
        d="M0 200 Q50 150 100 180 T200 160 T300 170 T400 150 V300 H0 Z"
        fill="url(#mountainGradient)"
        opacity="0.3"
      />
      
      {/* Traditional building/temple */}
      <g transform="translate(150, 120)">
        {/* Main building structure */}
        <rect x="20" y="60" width="60" height="80" fill="#8B4513" />
        
        {/* Traditional curved roof */}
        <path
          d="M10 60 Q20 45 50 50 Q80 45 90 60 Q85 55 50 55 Q15 55 10 60 Z"
          fill="url(#buildingGradient)"
        />
        
        {/* Roof details */}
        <path
          d="M15 65 Q50 58 85 65"
          stroke="#7C2D12"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Windows */}
        <rect x="30" y="80" width="12" height="15" fill="#FCD34D" opacity="0.8" />
        <rect x="58" y="80" width="12" height="15" fill="#FCD34D" opacity="0.8" />
        
        {/* Door */}
        <rect x="42" y="105" width="16" height="35" fill="#7C2D12" />
        <circle cx="54" cy="122" r="1" fill="#FCD34D" />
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