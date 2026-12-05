import SectionTitle from "./SectionTitle";
import { content } from "@/data/content";

export default function About() {
  const { about } = content;
  return (
    <section className="relative flex justify-center items-center px-5 pb-10 z-30">
      <div>
        <SectionTitle>{about.heading}</SectionTitle>
        <div className="prose dark:prose-invert text-lg text-foreground">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
