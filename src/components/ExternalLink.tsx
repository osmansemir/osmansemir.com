import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Text link to another site. Opens in a new tab and says so to screen readers. */
export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "font-semibold text-accent underline decoration-2 underline-offset-4 hover:decoration-[3px]",
        className,
      )}
    >
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
