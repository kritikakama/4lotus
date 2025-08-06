import React from "react";

interface HeadingProps {
  children: React.ReactNode;
  sizing?: 1 | 2 | 3 | 4 | 5 | 6;
  color?: "hero" | "about" | "whyus" | "services" | "dark" | "light" | "accent";
  size?:
    | "xs"
    | "sm"
    | "base"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl";
  className?: string;
}

const Heading: React.FC<HeadingProps> = ({
  children,
  sizing = 1,
  color = "hero",
  size = "6xl",
  className = "",
  ...props
}) => {
  const tagsize = `h${sizing}`;
  const varientclass = {
    hero: "bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent",
    about:
      "bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent",
    whyus:
      "bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent",
    services:
      "bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent",
    dark: "text-black",
    light: "text-white",
    accent: "text-gray-900",
  };
  const sizeClasses = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
    "4xl": "text-4xl",
    "5xl": "text-5xl",
    "6xl": "text-6xl",
  };

  return (
    <h1
      className={`${tagsize} ${varientclass[color]} ${sizeClasses[size]}  ${className}`}
      {...props}
    >
      {children}
    </h1>
  );
};
export default Heading;
