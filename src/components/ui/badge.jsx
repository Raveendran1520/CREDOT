import * as React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "danger";
}

export const Badge: React.FC<BadgeProps> = ({ variant = "default", className = "", ...props }) => {
  const variants = {
    default: "bg-slate-200 text-slate-800",
    success: "bg-green-200 text-green-800",
    danger: "bg-red-200 text-red-800",
  };
  return <span className={`px-2 py-1 rounded text-xs font-medium ${variants[variant]} ${className}`} {...props} />;
};
