import React from 'react';

const AnimatedPigIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="text-pink-400"
    {...props}
  >
    {/* Body */}
    <path d="M15.5,12c-2,0-3.8,0.9-5,2.4c-1.2-1.4-3-2.4-5-2.4C3.4,12,2,13.4,2,15.5C2,18,4,20,6.5,20c1.8,0,3.4-1.1,4.2-2.7 c0.8,1.6,2.4,2.7,4.2,2.7C17,20,19,18,19,15.5C19,13.4,17.6,12,15.5,12z"/>
    {/* Head */}
    <path d="M19,8c0-2.8-2.2-5-5-5s-5,2.2-5,5c0,1,0.3,1.9,0.8,2.7C11.1,10.3,12.7,10,14,10C16,10,17.8,10.6,19,11.5 C19,10.4,19,9.2,19,8z"/>
    {/* Snout */}
    <path d="M9.5,8C10.3,8,11,7.3,11,6.5S10.3,5,9.5,5S8,5.7,8,6.5S8.7,8,9.5,8z"/>
    <circle cx="8.5" cy="6.5" r="0.5" fill="black"/>
    <circle cx="10.5" cy="6.5" r="0.5" fill="black"/>
    {/* Tail */}
    <g style={{ transformOrigin: '20px 15px' }} className="animate-wag-tail">
        <path d="M19,15.5c0.6-0.1,1-0.3,1.4-0.6c0.6-0.5,1-1.2,1-2c0-1.1-0.9-2-2-2c-0.3,0-0.5,0.1-0.8,0.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
);

export default AnimatedPigIcon;