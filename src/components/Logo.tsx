
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className, size = 32 }: LogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="bul-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="url(#bul-logo-gradient)" />
      <path 
        d="M35 25H55C65 25 70 30 70 37.5C70 42 67.5 46 63 48.5C69 51 72.5 56 72.5 62.5C72.5 72.5 65 77.5 55 77.5H35V25ZM47 46H53C58 46 60 44 60 40C60 36 58 34 53 34H47V46ZM47 68.5H55C60.5 68.5 62.5 66.5 62.5 62C62.5 57.5 60.5 55.5 55 55.5H47V68.5Z" 
        fill="white" 
      />
    </svg>
  );
}
