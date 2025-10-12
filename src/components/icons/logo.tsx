import type { SVGProps } from 'react';

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15.5 3.5a1.5 1.5 0 0 1 3 0" />
      <path d="M8.5 3.5a1.5 1.5 0 0 0-3 0" />
      <path d="M17 3.5v2.5a1 1 0 0 1-1 1h-1" />
      <path d="M7 3.5v2.5a1 1 0 0 0 1 1h1" />
      <path d="M9 7v5.5A4.5 4.5 0 0 0 13.5 17h0a4.5 4.5 0 0 0 4.5-4.5V7" />
      <path d="M12 15.5V7" />
      <path d="M18 7c0-1.5-1-3.5-3-3.5" />
      <path d="m12 11 2-2" />
      <path d="m14 13-2-2" />
    </svg>
  );
}
