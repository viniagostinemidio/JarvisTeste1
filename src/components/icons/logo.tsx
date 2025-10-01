import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7,15l-3,3l3,3" />
      <path d="M10,18h11" />
      <path d="M17,6l3-3l-3-3" />
      <path d="M14,3h-11" />
      <path d="M10,3v18" />
    </svg>
  );
}
