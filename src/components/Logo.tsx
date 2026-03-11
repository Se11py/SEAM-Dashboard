/** SEAMUNs logo — uses logo.svg from public/ */
export default function Logo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt="SEAMUNs logo"
      className={className}
      fetchPriority="high"
    />
  )
}
