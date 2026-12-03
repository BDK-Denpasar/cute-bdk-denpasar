export function BdkLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill="#0F4C81" />
      <path
        d="M24 7L38 12.5V23.5C38 32.1 32.1 38.8 24 41.5C15.9 38.8 10 32.1 10 23.5V12.5L24 7Z"
        fill="#FFFFFF"
        fillOpacity="0.12"
        stroke="#FFFFFF"
        strokeWidth="1.75"
      />
      <path
        d="M16 19.5C16 18.67 16.67 18 17.5 18H23V31.5H17.5C16.67 31.5 16 30.83 16 30V19.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M32 19.5C32 18.67 31.33 18 30.5 18H25V31.5H30.5C31.33 31.5 32 30.83 32 30V19.5Z"
        fill="#DBEAFE"
      />
      <circle cx="24" cy="13.5" r="2.2" fill="#FBBF24" />
    </svg>
  );
}
