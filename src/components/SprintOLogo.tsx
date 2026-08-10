import React from 'react';

interface SprintOLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'icon' | 'dark' | 'light';
  className?: string;
}

export const SprintOLogo: React.FC<SprintOLogoProps> = ({
  size = 'md',
  variant = 'full',
  className = ''
}) => {
  const heights = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-16'
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Custom Graphic Logo matching official SprintO branding */}
      <div className={`relative flex items-center justify-center font-black ${heights[size]}`}>
        <svg viewBox="0 0 340 100" className="h-full w-auto filter drop-shadow-md">
          {/* Main Purple Background Track Outer */}
          <rect x="5" y="5" width="330" height="90" rx="45" fill="#6b21a8" stroke="#ffffff" strokeWidth="4" />
          
          {/* Top Yellow Arc Accent */}
          <path d="M 10 50 A 40 40 0 0 1 200 15 L 300 15" fill="none" stroke="#facc15" strokeWidth="12" strokeLinecap="round" />
          
          {/* Bottom Orange Arc Accent */}
          <path d="M 50 85 L 280 85" fill="none" stroke="#f97316" strokeWidth="8" strokeLinecap="round" />

          {/* Race Track Oval Graphic around the O */}
          <path d="M 230 25 C 290 10, 320 30, 310 50 C 300 70, 270 85, 230 75 C 200 65, 210 35, 240 25 Z" 
                fill="#ffffff" stroke="#6b21a8" strokeWidth="5" />

          {/* Yellow Arrow Indicators on Track */}
          <polygon points="260,18 280,25 265,32" fill="#eab308" stroke="#1e1b4b" strokeWidth="2" />
          <polygon points="260,78 280,71 265,64" fill="#eab308" stroke="#1e1b4b" strokeWidth="2" />

          {/* Checkered Flag Graphic Patches */}
          <g transform="translate(15, 52) scale(0.6)">
            <rect x="0" y="0" width="8" height="8" fill="#ffffff" />
            <rect x="8" y="0" width="8" height="8" fill="#000000" />
            <rect x="0" y="8" width="8" height="8" fill="#000000" />
            <rect x="8" y="8" width="8" height="8" fill="#ffffff" />
            <rect x="16" y="0" width="8" height="8" fill="#ffffff" />
            <rect x="24" y="0" width="8" height="8" fill="#000000" />
            <rect x="16" y="8" width="8" height="8" fill="#000000" />
            <rect x="24" y="8" width="8" height="8" fill="#ffffff" />
          </g>

          {/* Main "Sprint" Text in Bold Yellow */}
          <text x="35" y="58" 
                fontFamily="system-ui, -apple-system, sans-serif" 
                fontWeight="900" 
                fontSize="52" 
                fill="#facc15" 
                stroke="#1e1b4b" 
                strokeWidth="3"
                letterSpacing="-1">
            Sprint
          </text>

          {/* "O" in Purple Inside White Track */}
          <text x="248" y="62" 
                fontFamily="system-ui, -apple-system, sans-serif" 
                fontWeight="900" 
                fontSize="52" 
                fill="#6b21a8" 
                stroke="#ffffff" 
                strokeWidth="2">
            O
          </text>

          {/* Subtitle Banner: Start To Achieve */}
          <rect x="90" y="65" width="135" height="18" rx="9" fill="#581c87" stroke="#facc15" strokeWidth="1.5" />
          <text x="157" y="78" 
                fontFamily="system-ui, -apple-system, sans-serif" 
                fontWeight="700" 
                fontSize="11" 
                fill="#ffffff" 
                textAnchor="middle">
            Start To Achieve
          </text>
        </svg>
      </div>

      {variant === 'full' && (
        <div className="flex flex-col">
          <span className="text-base font-black tracking-tight text-purple-900 leading-none">
            Sprint<span className="text-amber-500">O</span>
          </span>
          <span className="text-[10px] font-bold text-amber-600 tracking-wider uppercase mt-0.5">
            CoWorking Space
          </span>
        </div>
      )}
    </div>
  );
};
