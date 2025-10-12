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
      <path d="M12 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 0V2m0 3h-3m3 0h3m-3 2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 0V5m0 3h-3m3 0h3m-3 2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 0V10m0 3h-3m3 0h3m-3 2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 0V15m0 3h-3m3 0h3m-3 2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 0V20m0 3h-3m3 0h3" />
    </svg>
  );
}
