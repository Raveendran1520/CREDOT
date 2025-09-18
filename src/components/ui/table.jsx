import * as React from "react";

export function Table({ className = "", ...props }) {
  return <table className={`w-full border-collapse ${className}`} {...props} />;
}
export function TableHeader(props) {
  return <thead {...props} />;
}
export function TableRow(props) {
  return <tr {...props} />;
}
export function TableHead(props) {
  return <th className="border px-2 py-1 text-left" {...props} />;
}
export function TableBody(props) {
  return <tbody {...props} />;
}
export function TableCell(props) {
  return <td className="border px-2 py-1" {...props} />;
}
