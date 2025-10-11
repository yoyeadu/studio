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
      <path d="M4 18a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V6a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4Z" />
      <path d="M8 8v7c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V8" />
      <path d="M8 8a2 2 0 1 0-4 0" />
      <path d="M16 8a2 2 0 1 1 4 0" />
      <path d="M12 17v2a2.5 2.5 0 0 1-5 0" />
      <path d="M17 19a2.5 2.5 0 0 1-5 0" />
      <path d="M12.5 3c-.3 1.2-.5 2.5-.5 4 0 2.2 1.8 4 4 4" />
      <path d="m14 4 2 2" />
      <path d="m18 6-2-2" />
    </svg>
  );
}
