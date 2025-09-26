import type { LucideProps } from 'lucide-react';

export const SnakeIcon = (props: LucideProps) => (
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
    <path d="M11.5 16.5A2.5 2.5 0 1 0 14 14" />
    <path d="M6 18c.9.9 1.8 1.5 3.1 1.5" />
    <path d="M16 11.5c0-2.5-1.5-4-4-4" />
    <path d="M12 7.5c2.5 0 4-1.5 4-4" />
    <path d="M5.5 13H4a2 2 0 0 0-2 2v1" />
    <path d="M16 3.5c2.5 0 4-1.5 4-4" />
  </svg>
);
