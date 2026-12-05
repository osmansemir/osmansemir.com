import { content, LINKS } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { ModeToggle } from "./mode-toggle";

const iconLink =
  "inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-line";

export default function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <header className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 px-6 py-5">
        <a href="/" className="font-semibold text-lead tracking-tight">
          Osman Semir
        </a>
        <div className="flex items-center gap-1 sm:gap-6">
          <nav aria-label="Sections" className="hidden sm:block">
            <ul className="flex gap-6">
              {content.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-medium hover:underline hover:decoration-2 hover:underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center">
            <a href={LINKS.github} aria-label="GitHub" className={iconLink}>
              <GitHubIcon />
            </a>
            <a href={LINKS.linkedin} aria-label="LinkedIn" className={iconLink}>
              <LinkedInIcon />
            </a>
            <ModeToggle />
          </div>
        </div>
      </header>
    </>
  );
}
