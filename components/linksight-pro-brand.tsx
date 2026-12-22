import { cn } from "@/lib/utils"

interface ProShimmerTextProps {
  tone?: "dark" | "light"
  className?: string
}

/**
 * Animated "PRO" wordmark matching Android's LinkSightProBrandTitle.kt
 * (4s seamless linear sweep at 109.29deg across AzureBlue / TealAccent stops).
 */
export function ProShimmerText({ tone = "dark", className }: ProShimmerTextProps) {
  return (
    <span
      className={cn(
        "linksight-pro-shimmer inline-block font-bold",
        tone === "light" && "linksight-pro-shimmer-light",
        className,
      )}
    >
      PRO
    </span>
  )
}

interface LinkSightProBrandTitleProps {
  tone?: "dark" | "light"
  className?: string
  proClassName?: string
}

/**
 * Branded "LinkSight PRO" title with an animated blue shimmer fill inside "PRO".
 * Pure CSS animation — works in both Server and Client Components and respects
 * prefers-reduced-motion.
 */
export function LinkSightProBrandTitle({
  tone = "dark",
  className,
  proClassName,
}: LinkSightProBrandTitleProps) {
  return (
    <span className={className}>
      LinkSight <ProShimmerText tone={tone} className={proClassName} />
    </span>
  )
}
