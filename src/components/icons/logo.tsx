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
      <path d="M6.5 3.5a1.5 1.5 0 0 1 3 0" />
      <path d="M8 3.5V9a1 1 0 0 0 1 1h2" />
      <path d="M17.5 3.5a1.5 1.5 0 0 0-3 0" />
      <path d="M16 3.5V9a1 1 0 0 1-1 1h-2" />
      <path d="M11 10v2.5a1.5 1.5 0 0 1-1.5 1.5H8.5a1.5 1.5 0 0 1-1.5-1.5V10" />
      <path d="M14 18a3 3 0 1 0-6 0" />
      <path d="M15.5 6.5c.66-.66 1.5-2 1.5-3" />
      <path d="M17 9.5c-3 0-4.5 2-4.5 4.5" />
      <path d="M12.5 14c0 3 1.5 4.5 4.5 4.5" />
    </svg>
  );
}
