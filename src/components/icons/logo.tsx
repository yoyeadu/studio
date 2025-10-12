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
      <path d="M6 3v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V3" />
      <path d="M9 8v2.5a3.5 3.5 0 0 1-3.5 3.5h-1A3.5 3.5 0 0 1 1 10.5V8" />
      <path d="M15 8v2.5a3.5 3.5 0 0 0 3.5 3.5h1a3.5 3.5 0 0 0 3.5-3.5V8" />
      <path d="M12 14v4" />
      <path d="M12 22a4 4 0 0 0 4-4h-8a4 4 0 0 0 4 4Z" />
    </svg>
  );
}
