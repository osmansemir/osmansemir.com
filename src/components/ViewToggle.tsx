import { useId, useState } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type Views = NonNullable<Project["views"]>;

/**
 * The page's one interactive flourish: switch the featured screenshot between
 * language versions. Native radio buttons give Tab + arrow-key support for free.
 * Images other than the first load only when the visitor shows interest.
 */
export function ViewToggle({ views }: { views: Views }) {
  const { options } = views;
  const name = useId();
  const [active, setActive] = useState(options[0].id);
  const [loaded, setLoaded] = useState<string[]>([options[0].id]);
  const preloadAll = () =>
    setLoaded((prev) =>
      prev.length === options.length ? prev : options.map((o) => o.id),
    );

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-surface">
        {options
          .filter((o) => loaded.includes(o.id))
          .map((o, i) => {
            const isActive = o.id === active;
            return (
              <img
                key={o.id}
                src={o.image.src}
                alt={isActive ? o.image.alt : ""}
                aria-hidden={isActive ? undefined : true}
                width={1200}
                height={675}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className={cn(
                  "absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-safe:duration-150",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
            );
          })}
      </div>
      <figcaption className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <fieldset
          className="inline-flex w-fit rounded-full border border-line bg-surface p-1"
          onPointerEnter={preloadAll}
          onFocus={preloadAll}
        >
          <legend className="sr-only">Show the site in</legend>
          {options.map((o) => (
            <label
              key={o.id}
              lang={o.lang}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                o.id === active ? "bg-accent text-on-accent" : "text-ink",
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.id}
                checked={o.id === active}
                onChange={() => {
                  preloadAll();
                  setActive(o.id);
                }}
                className="sr-only"
              />
              {o.label}
            </label>
          ))}
        </fieldset>
        <span className="text-caption text-muted">{views.caption}</span>
      </figcaption>
    </figure>
  );
}
