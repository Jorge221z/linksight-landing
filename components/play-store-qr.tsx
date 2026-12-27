import { cn } from "@/lib/utils"

interface PlayStoreQRProps {
  tone?: "light" | "dark"
  size?: number
  className?: string
}

/**
 * High-contrast static SVG QR code linking to LinkSight on Google Play
 * with desktop QR referrer attribution (LS-59). Always rendered on a pure
 * white quiet-zone pad so phone cameras lock on reliably on any surface.
 */
export function PlayStoreQR({ tone = "light", size = 120, className }: PlayStoreQRProps) {
  const isDark = tone === "dark"

  return (
    <div className={cn("flex-col items-center text-center", className)}>
      <div
        className={cn(
          "rounded-xl bg-white p-2 shadow-xs",
          isDark ? "ring-1 ring-white/15" : "ring-1 ring-zinc-300/90",
        )}
      >
        <img
          src="/images/play-store-qr.svg"
          alt="QR code to install LinkSight on Android via Google Play"
          width={size}
          height={size}
          loading="lazy"
          className="block rounded-md"
          style={{ width: size, height: size }}
        />
      </div>
      <p
        className={cn(
          "mt-2.5 max-w-[152px] font-mono text-xs leading-snug",
          isDark ? "text-slate-300" : "text-ls-carbon-700",
        )}
      >
        Scan to install on{" "}
        <span className="inline-flex items-center gap-1 whitespace-nowrap align-baseline">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={cn(
              "inline-block size-3.5 shrink-0 -translate-y-[1px]",
              isDark ? "text-[#3DDC84]" : "text-[#22A861]",
            )}
            aria-hidden
          >
            <path d="M17.6 9.48l1.84-3.18a.49.49 0 0 0-.18-.67.49.49 0 0 0-.67.18l-1.87 3.24A11.43 11.43 0 0 0 12 8c-1.72 0-3.34.38-4.72 1.05L5.41 5.81a.49.49 0 0 0-.67-.18.49.49 0 0 0-.18.67L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
          </svg>
          <span>Android</span>
        </span>
      </p>
    </div>
  )
}
