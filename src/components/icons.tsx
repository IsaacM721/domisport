
import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6 4C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H13C17.4183 20 21 16.4183 21 12C21 7.58172 17.4183 4 13 4H6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 9L12 12L9 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FrisbeeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-2.239 10-5s-4.477-5-10-5-10 2.239-10 5 4.477 5 10 5z" />
      <path d="M12 12c-3.314 0-6-1.343-6-3s2.686-3 6-3 6 1.343 6 3-2.686 3-6 3z" />
      <path d="M12 9v3" />
    </svg>
  );
}

export function YogaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.5 10a2.5 2.5 0 0 1 5 0V11" />
      <path d="M4 11.5a2.5 2.5 0 0 1 5 0V12" />
      <path d="M2 12h20" />
      <path d="M16 12v3a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-3" />
      <path d="M12 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
      <path d="M17.5 17.5c-2 2-6 2-8 0" />
      <path d="M9.5 21a2.5 2.5 0 0 0-5 0" />
      <path d="M19.5 21a2.5 2.5 0 0 1-5 0" />
    </svg>
  );
}
