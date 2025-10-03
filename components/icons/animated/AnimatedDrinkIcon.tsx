import React from 'react';

const AnimatedDrinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-400"
    {...props}
  >
    {/* Glass */}
    <path d="M5 3h14l-2 15H7L5 3z" />
    <path d="M7 3l2 15" /> 
    <line x1="5" y1="9" x2="19" y2="9" />

    {/* Bubbles */}
    <g fill="currentColor">
        <circle cx="10" cy="15" r="1" className="animate-fizz-1" />
        <circle cx="14" cy="16" r="0.8" className="animate-fizz-2" />
        <circle cx="12" cy="14" r="1.2" className="animate-fizz-3" />
    </g>
  </svg>
);

export default AnimatedDrinkIcon;