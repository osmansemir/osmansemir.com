import { LINKS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1120px] px-6 text-caption text-muted">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8">
        <p>© {new Date().getFullYear()} Osman Semir · Dubai</p>
        <ul className="flex gap-6">
          <li>
            <a href={LINKS.blog} className="hover:text-ink hover:underline">
              Blog
            </a>
          </li>
          <li>
            <a href={LINKS.github} className="hover:text-ink hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={LINKS.linkedin} className="hover:text-ink hover:underline">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
