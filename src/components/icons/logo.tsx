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
      <path d="M17.5 3.5a1.5 1.5 0 0 0-3 0" />
      <path d="M8 3.5v2.5a1 1 0 0 0 1 1h6a1 1 0 0 1 1 1v0a2 2 0 0 1-2 2h-2.5" />
      <path d="M16 3.5v2.5a1 1 0 0 1-1 1H9.5" />
      <path d="M13.5 9s-1.5 2-1.5 4.5v5" />
      <path d="M18 19a3 3 0 1 0-6 0 3 3 0 0 0 6 0z" />
      <path d="M13.5 16.5c1-6.5 6-6.5 6-10" />
      <path d="M12 12c-4-1-4.5-4-4.5-6" />
    </svg>
  );
}
