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
      <path d="M20.2 10.2c.1-.4.2-.8.2-1.2C20.4 4.5 16.9 1 12.4 1S4.4 4.5 4.4 9c0 .4.1.8.2 1.2" />
      <path d="M4.6 10.4a2 2 0 0 1-2.1 2.1" />
      <path d="M21.9 12.5a2 2 0 0 1-2.1-2.1" />
      <path d="M14.4 13.4c-1.2 0-2.3-.5-3.1-1.3-.8-.8-1.3-1.9-1.3-3.1" />
      <path d="M15.4 13.4h-1.1c-.6 0-1.1.5-1.1 1.1v2.3c0 .6-.5 1.1-1.1 1.1h-1.1" />
      <path d="m15.4 13.4-3.1 3.1" />
      <path d="M15.4 13.4c1.1 1.1 1.1 2.9 0 4s-2.9 1.1-4 0" />
      <path d="M11.4 20.4v1.5" />
      <circle cx="11.4" cy="22.9" r="1" fill="currentColor" />
    </svg>
  );
}
