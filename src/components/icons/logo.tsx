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
      <path d="M4.8 2.3A.3.3 0 1 0 5 2a.3.3 0 0 0-.2.3Z" />
      <path d="M6.4 4a.3.3 0 1 1-.4-.4.3.3 0 0 1 .4.4Z" />
      <path d="M8 13v-2.3c0-1.2 1-2.5 2.4-2.5h0c1.3 0 2.4 1.2 2.4 2.5V13" />
      <path d="M8 13H5.7c-.4 0-.7.3-.7.7v1.6c0 .4.3.7.7.7h1.6c.4 0 .7-.3.7-.7v-1.6c0-.4-.3-.7-.7-.7Z" />
      <path d="M16 13h2.3c.4 0 .7.3.7.7v1.6c0 .4-.3.7-.7.7h-1.6c-.4 0-.7-.3-.7-.7v-1.6c0-.4.3-.7.7-.7Z" />
      <path d="M10.4 8.2c-.3-.2-.6-.4-1-.5" />
      <path d="M13.6 8.2c.3-.2.6-.4 1-.5" />
      <path d="m4.5 4.5 1 1" />
      <path d="m18 5 1-1" />
      <path d="M12 8v13" />
      <path d="M9 18H7.7c-.4 0-.7.3-.7.7v1.6c0 .4.3.7.7.7h1.6c.4 0 .7-.3.7-.7v-1.6c0-.4-.3-.7-.7-.7Z" />
      <path d="M17 18h-1.3c-.4 0-.7.3-.7.7v1.6c0 .4.3.7.7.7h1.6c.4 0 .7-.3.7-.7v-1.6c0-.4-.3-.7-.7-.7Z" />
    </svg>
  );
}