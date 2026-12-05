import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/projects";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

export default function Projects() {
  return (
    <section
      id="work"
      className={cn(
        " relative z-30 flex flex-col w-full ",
        "px-5 min-[500px]:px-20 sm:px-5  py-10 sm:w-8/10 md:w-9/10 lg:w-7/10",
      )}
    >
      <SectionTitle>{content.projects.heading}</SectionTitle>
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((item) => (
          <ProjectCard key={item.id} project={item} />
        ))}
      </div>
    </section>
  );
}
