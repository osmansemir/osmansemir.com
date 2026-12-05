import { content } from "@/data/content";
import { projects, type Project } from "@/data/projects";
import { ExternalLink } from "./ExternalLink";
import { ViewToggle } from "./ViewToggle";

function ProjectLinks({ project }: { project: Project }) {
  const { links } = project;
  if (!links.live && !links.source) return null;
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2">
      {links.live && (
        <ExternalLink href={links.live}>
          {content.projects.liveLabel}
          <span className="sr-only">: {project.title}</span>
        </ExternalLink>
      )}
      {links.source && (
        <ExternalLink href={links.source}>
          {content.projects.sourceLabel}
          <span className="sr-only">: {project.title}</span>
        </ExternalLink>
      )}
    </p>
  );
}

function Stack({ stack }: { stack: string[] }) {
  return (
    <p className="text-caption text-muted">
      <span className="sr-only">Built with: </span>
      {stack.join(" · ")}
    </p>
  );
}

function Featured({ project }: { project: Project }) {
  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        {project.views ? (
          <ViewToggle views={project.views} />
        ) : (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={1200}
            height={675}
            className="aspect-video w-full rounded-lg border border-line bg-surface object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-4 lg:col-span-5">
        <h3 className="text-h3 font-semibold tracking-tight md:text-h2">
          {project.title}
        </h3>
        <p className="max-w-[65ch]">{project.summary}</p>
        <p className="max-w-[65ch] text-muted">{project.challenge}</p>
        <Stack stack={project.stack} />
        <ProjectLinks project={project} />
        {project.note && (
          <p className="text-caption text-muted">{project.note}</p>
        )}
      </div>
    </article>
  );
}

function Row({ project }: { project: Project }) {
  return (
    <li className="grid gap-5 border-t border-line py-10 sm:grid-cols-12 sm:gap-8">
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full rounded-md border border-line bg-surface object-cover sm:col-span-5 lg:col-span-4"
      />
      <div className="flex flex-col gap-3 sm:col-span-7 lg:col-span-8">
        <h3 className="text-lead font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="max-w-[65ch]">{project.summary}</p>
        <p className="max-w-[65ch] text-muted">{project.challenge}</p>
        <Stack stack={project.stack} />
        <ProjectLinks project={project} />
        {project.note && (
          <p className="text-caption text-muted">{project.note}</p>
        )}
      </div>
    </li>
  );
}

export default function Work() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto w-full max-w-[1120px] scroll-mt-6 px-6 py-12 md:py-16"
    >
      <h2
        id="work-heading"
        className="mb-10 font-display text-h3 md:mb-14 md:text-h2"
      >
        {content.projects.heading}
      </h2>
      {featured && <Featured project={featured} />}
      <ul className="mt-16 md:mt-24">
        {rest.map((p) => (
          <Row key={p.id} project={p} />
        ))}
      </ul>
    </section>
  );
}
