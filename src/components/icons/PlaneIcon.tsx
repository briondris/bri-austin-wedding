export default function PlaneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className}>
      <path
        d="M73.500 78.700L66 44.500l14.600-14.600c6.200-6.200 8.300-14.600 6.200-18.700-4.200-2.100-12.500 0-18.700 6.200L53.500 32 19.300 24.500c-2.100-.4-3.700.4-4.600 2.100l-1.200 2.100c-.8 2.100-.4 4.200 1.200 5.400L36.800 48.700l-8.300 12.500H16l-4.200 4.200 12.500 8.300 8.300 12.500 4.200-4.200V69.500l12.500-8.300 14.600 22.100c1.200 1.700 3.300 2.100 5.400 1.200l2.100-.8c1.700-1.200 2.500-2.900 2.100-5z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
