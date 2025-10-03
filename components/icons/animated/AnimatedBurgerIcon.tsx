import React from 'react';

const AnimatedBurgerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="text-amber-400"
    {...props}
  >
    <g className="animate-jiggle" style={{ transformOrigin: 'center' }}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="none"/>
      {/* Top Bun */}
      <path d="M12 6c-2.76 0-5 1.12-5 2.5S9.24 11 12 11s5-1.12 5-2.5S14.76 6 12 6zm0 3c-1.66 0-3-.67-3-1.5S10.34 6 12 6s3 .67 3 1.5S13.66 9 12 9z"/>
      {/* Lettuce */}
      <path d="M6 12.5c0-.17.02-.33.04-.5h11.92c.02.17.04.33.04.5 0 .83-.67 1.5-1.5 1.5h-9C6.67 14 6 13.33 6 12.5z" fill="#7CFC00"/>
      {/* Patty */}
      <path d="M6 14h12v2H6z" fill="#8B4513"/>
      {/* Bottom Bun */}
      <path d="M7 16.5c0 .83.67 1.5 1.5 1.5h7c.83 0 1.5-.67 1.5-1.5v-1H7v1z"/>
    </g>
  </svg>
);

export default AnimatedBurgerIcon;