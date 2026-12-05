import { content, EMAIL } from "@/data/content";

export default function Hero() {
  const { hero } = content;
  return (
    <section
      id="hero"
      className="py-30 px-5 relative flex justify-center items-center z-30 "
    >
      <div className="flex flex-col gap-6 max-w-4xl">
        <h1 className="font-serif text-4xl font-bold md:text-6xl text-balance">
          {hero.headline}
        </h1>
        <p className="text-xl max-w-[65ch] text-pretty">{hero.supporting}</p>
        <div className="flex flex-wrap gap-4 items-center">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-primary text-primary-foreground px-6 py-2 text-lg font-bold"
          >
            {hero.primaryCta}
          </a>
          <a
            href="#work"
            className="font-medium underline decoration-2 underline-offset-4"
          >
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
