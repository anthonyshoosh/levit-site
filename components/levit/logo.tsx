import Link from "next/link"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"

type LogoProps = {
  variant?: "wordmark" | "mark"
  className?: string
  priority?: boolean
  href?: string | null
}

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 120"
      fill="none"
      aria-hidden="true"
      className={cn("text-primary", className)}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M28 12 H72 L90 40 L50 114 L10 40 Z M35.5 20.5 H64.5 L79.5 40 L50 100.5 L20.5 40 Z"
      />
      <rect x="20.5" y="36.5" width="59" height="7" fill="currentColor" />
      <rect x="46.5" y="36.5" width="7" height="40" fill="currentColor" />
      <rect x="46.5" y="69.5" width="25" height="7" fill="currentColor" />
    </svg>
  )
}

export function Logo({
  variant = "wordmark",
  className,
  href = "/",
}: LogoProps) {
  const content =
    variant === "mark" ? (
      <LogoMark className={cn("h-9 w-auto", className)} />
    ) : (
      <span
        className={cn(
          "inline-flex h-9 items-center gap-2.5 md:h-10",
          className
        )}
      >
        <LogoMark className="h-full w-auto shrink-0" />
        <span className="flex flex-col leading-none">
          <span className="font-serif text-[1.35rem] tracking-[0.12em] text-foreground md:text-[1.55rem]">
            LEVIT
          </span>
          <span className="mt-1 text-[0.55rem] font-medium tracking-[0.42em] text-foreground/70 md:text-[0.62rem]">
            JEWELERS
          </span>
        </span>
      </span>
    )

  if (href === null) {
    return content
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center"
      aria-label={siteConfig.name}
    >
      {content}
    </Link>
  )
}
