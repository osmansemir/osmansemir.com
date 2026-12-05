export type Project = {
  /** 1200×675 WebP in public/projects/. */
  image: { src: string; alt: string };
  title: string;
  desc: string;
  tech: string[];
  website?: string;
  source?: string;
  /** Short muted note shown under the project's buttons. */
  note?: string;
};
