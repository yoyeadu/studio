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
      <path d="M6 3v2a3 3 0 0 0 3 3h2" />
      <path d="M11 8v2.5a3.5 3.5 0 0 1-3.5 3.5h-1A3.5 3.5 0 0 1 3 10.5V8" />
      <path d="M14 3v2a3 3 0 0 0 3 3h0" />
      <path d="M15.5 8c.3-1 .4-1.8.4-2.5V3" />
      <path d="M13 14v3.07a3.5 3.5 0 0 1-2.56 3.37" />
      <path d="M13.5 14.5c1.5-1.5 3-2.5 5.5-2.5s2.5 1.5 2.5 3c0 2-2 3-3 3" />
      <path d="M18.5 15c-1.5 1.5-3 2.5-5.5 2.5s-2.5-1.5-2.5-3" />
      <circle cx="12" cy="18" r="2.5" strokeWidth="1.5" />
    </svg>
  );
}
