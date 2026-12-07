import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "./icons";

export function ModeToggle({ className }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex size-9 sm:size-10 items-center justify-center rounded-full text-ink hover:bg-line cursor-pointer",
        className,
      )}
    >
      {/* Shows the theme you'll switch to. */}
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
