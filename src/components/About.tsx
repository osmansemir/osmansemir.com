import { content } from "@/data/content";

export default function About() {
  const { about, tools } = content;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto grid w-full max-w-[1120px] scroll-mt-6 gap-10 px-6 py-16 md:py-20 lg:grid-cols-12"
    >
      <div className="lg:col-span-7">
        <h2 id="about-heading" className="mb-6 font-display text-h3 md:text-h2">
          {about.heading}
        </h2>
        <div className="flex max-w-[65ch] flex-col gap-5">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <div className="lg:col-span-5 lg:pt-3">
        <h3 className="mb-5 text-lead font-semibold tracking-tight">
          {tools.heading}
        </h3>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4">
          {tools.groups.map((g) => (
            <div key={g.name} className="contents">
              <dt className="font-semibold">{g.name}</dt>
              <dd className="text-muted">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
