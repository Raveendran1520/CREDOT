import * as React from "react";

export function Select({ children, className = "", ...props }) {
  return (
    <select className={`border rounded-md px-3 py-2 text-sm ${className}`} {...props}>
      {children}
    </select>
  );
}

// fake subcomponents for API compatibility
export const SelectTrigger = (props) => <div {...props} />;
export const SelectValue = (props) => <span {...props} />;
export const SelectContent = (props) => <div {...props} />;
export const SelectItem = (props) => <option {...props} />;
