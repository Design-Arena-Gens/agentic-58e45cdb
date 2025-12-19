type SparkleIconProps = {
  className?: string;
};

export function SparkleIcon({ className }: SparkleIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2.5L13.86 8.04L19.5 10L13.86 11.96L12 17.5L10.14 11.96L4.5 10L10.14 8.04L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M5 20L5.8 17.8L8 17L5.8 16.2L5 14L4.2 16.2L2 17L4.2 17.8L5 20Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M19 19L19.6 17.4L21 17L19.6 16.6L19 15L18.4 16.6L17 17L18.4 17.4L19 19Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
