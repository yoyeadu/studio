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
      <path d="M14.5 3.5a1.5 1.5 0 0 1 3 0" />
      <path d="M8 3.5v2.5a1 1 0 0 1-1 1H5.5" />
      <path d="M16 3.5v2.5a1 1 0 0 0 1 1h1.5" />
      <path d="M10.5 9.5v5.5a3 3 0 0 0 3 3h0" />
      <path d="M8 7v2.5C8 13.13 10.87 16 14.5 16S21 13.13 21 9.5S18.13 3 14.5 3c-1.2 0-2.32.3-3.3.83" />
      <path d="M14.5 16c.38 0 .75-.02 1.12-.06A5.5 5.5 0 0 1 21 11" />
      <path d="m11.5 6.5-5 5" />
      <path d="M5.5 7.5a4 4 0 0 0-3 3.5c0 2.21 1.79 4 4 4h.5" />
      <path d="M7 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
    </svg>
  );
}
