import { Moon, Sun } from "lucide-react";

import { Button } from "./ui/button";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

export function ModeToggle({ className }: { className?: string }) {
  const { setTheme, theme } = useTheme();
  const handleClick = () => {
    const toTheme = theme === "light" ? "dark" : "light";
    setTheme(toTheme);
  };

  return (
    <Button
      className={cn(
        "absolute right-5 top-5 rounded-full bg-yellowish text-foreground dark:text-background cursor-pointer",
        " hover:bg-yellowish/90 ease-in-out duration-200 z-100",
        className,
      )}
      onClick={handleClick}
      aria-label={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
    >
      {theme === "light" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  );
}
