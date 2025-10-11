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
      <path d="M12 8c-2.5 0-4.5 2-4.5 4.5S9.5 17 12 17s4.5-2 4.5-4.5S14.5 8 12 8z" />
      <path d="M12 12.5V3" />
      <path d="M5 19.5v-3.5a2.5 2.5 0 0 1 2.5-2.5h1" />
      <path d="M19 19.5v-3.5a2.5 2.5 0 0 0-2.5-2.5h-1" />
      <circle cx="12" cy="12.5" r="7.5" />
    </svg>
  );
}
