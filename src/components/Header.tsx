import { useEffect, useRef, useState } from "react";
import { content, LINKS } from "@/data/content";
import { GitHubIcon, LinkedInIcon, MenuIcon } from "./icons";
import { ModeToggle } from "./mode-toggle";

// Same header pattern as the blog (mindvale, src/components/Header.astro):
// below sm, a ☰ toggle opens an in-flow panel under the top row.
const iconLink =
  "inline-flex size-9 items-center justify-center rounded-full text-ink hover:bg-line sm:size-10";
const navLink =
  "font-medium hover:underline hover:decoration-2 hover:underline-offset-4";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Links here are #anchors on this page, so close the menu after the jump.
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <header className="mx-auto w-full max-w-[1120px] px-6 py-5">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <a href="/" className="font-semibold text-lead tracking-tight">
            Osman Semir
          </a>
          <div className="flex shrink-0 items-center gap-1 sm:gap-6">
            <nav aria-label="Sections" className="hidden sm:block">
              <ul className="flex gap-6">
                {content.nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={navLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center">
              <a
                href={LINKS.github}
                aria-label="GitHub"
                className={iconLink}
              >
                <GitHubIcon />
              </a>
              <a
                href={LINKS.linkedin}
                aria-label="LinkedIn"
                className={iconLink}
              >
                <LinkedInIcon />
              </a>
              <ModeToggle />
              <button
                ref={menuButton}
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={`${iconLink} cursor-pointer sm:hidden`}
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Sections"
          hidden={!menuOpen}
          className="mt-4 border-t border-line pt-4 sm:hidden"
        >
          <ul className="flex flex-col gap-1">
            {content.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className={`${navLink} block py-2 text-lead`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
