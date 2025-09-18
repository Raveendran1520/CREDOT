import * as React from "react";

export function Switch({ checked, onChange, className = "", ...props }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className={`h-4 w-8 rounded-full cursor-pointer accent-blue-600 ${className}`}
      {...props}
    />
  );
}
