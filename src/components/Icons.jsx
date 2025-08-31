// icons.jsx
import React from "react";

export const BlogCustomIcon = ({ size = 64, color = "currentColor" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    viewBox="0 0 24 24"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Outer notebook shape */}
    <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
    
    {/* Blog title lines */}
    <line x1="7" y1="8" x2="17" y2="8" />
    <line x1="7" y1="12" x2="14" y2="12" />
    <line x1="7" y1="16" x2="12" y2="16" />
  </svg>
);
