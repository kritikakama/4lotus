import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = "" }) => (
  <div
    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border shadow-sm ${className}`}
  >
    {children}
  </div>
);

export default Badge;
