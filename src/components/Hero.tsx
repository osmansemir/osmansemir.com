import { content, EMAIL } from "@/data/content";

export default function Hero() {
  const { hero } = content;
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-[1120px] px-6 pb-12 pt-12 md:pb-16 md:pt-24"
    >
      <h1
        id="hero-heading"
        className="max-w-[18ch] font-display text-h1 text-balance md:text-display"
      >
        {hero.headline}
      </h1>
      <p className="mt-6 max-w-[65ch] text-lead text-muted text-pretty">
        {hero.supporting}
      </p>
      <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex w-full items-center justify-center rounded-full bg-accent px-7 py-3 text-lead font-semibold text-on-accent hover:bg-[color-mix(in_oklab,var(--accent)_85%,var(--ink))] sm:w-auto"
        >
          {hero.primaryCta}
        </a>
        <a
          href="#work"
          className="font-semibold text-accent underline decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          {hero.secondaryCta}
        </a>
      </div>
    </section>
  );
}
