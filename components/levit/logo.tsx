import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"

type LogoProps = {
  variant?: "wordmark" | "mark"
  className?: string
  priority?: boolean
  href?: string | null
}

export function Logo({
  variant = "wordmark",
  className,
  priority = false,
  href = "/",
}: LogoProps) {
  const image =
    variant === "mark" ? (
      <Image
        src="/images/logo-mark.png"
        alt={siteConfig.name}
        width={528}
        height={462}
        className={cn("h-9 w-auto", className)}
        priority={priority}
      />
    ) : (
      <Image
        src="/images/logo-wordmark.png"
        alt={siteConfig.name}
        width={1148}
        height={355}
        className={cn("h-9 w-auto md:h-10", className)}
        priority={priority}
      />
    )

  if (href === null) {
    return image
  }

  return (
    <Link href={href} className="inline-flex items-center" aria-label={siteConfig.name}>
      {image}
    </Link>
  )
}
