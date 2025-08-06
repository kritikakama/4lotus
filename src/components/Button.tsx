import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  btncolor?: "blue" | "orange" | "primary" | "secondary";
  btnhover?: "blue" | "orange" | "primary" | "secondary";
  btntextcol?: "light" | "dark";
  rounded?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
}

const Button: React.FC<ButtonProps> = ({
  btncolor = "primary",
  btnhover = "primary",
  btntextcol = "dark",
  rounded = "md",
  className = "",
  children,
  ...rest
}) => {
  const colorClasses = {
    blue: "bg-gradient-to-r from-cyan-500 to-blue-500",
    orange: "bg-gradient-to-r from-purple-600 to-pink-600",
    primary: "bg-transparent",
    secondary: "bg-[#1C3A9B]",
  };
  const hoverClasses = {
    blue: "hover:from-cyan-600 hover:to-blue-600",
    orange: "hover:from-purple-700 hover:to-pink-700",
    primary: "hover:bg-blue-500",
    secondary: "hover:bg-[#1C3A9B]",
  };
  const textColorClasses = {
    light: "text-white",
    dark: "text-black",
  };
  const radiusClasses = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
  };

  return (
    <button
      className={`${colorClasses[btncolor]} ${hoverClasses[btnhover]} ${textColorClasses[btntextcol]} ${radiusClasses[rounded]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
