
import React from 'react';

const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="50" cy="50" r="48" fill="black" stroke="white" strokeWidth="4" />
    <path
      d="M30 40 C30 30, 70 30, 70 40 C 75 40, 75 45, 70 45 L30 45 C25 45, 25 40, 30 40 Z"
      fill="white"
    />
    <path
      d="M30 60 Q 50 85, 70 60 C 75 65, 75 75, 65 75 L 35 75 C 25 75, 25 65, 30 60 Z"
      fill="white"
    />
  </svg>
);

export default Logo;
