import Link from "next/link";
import type { ProjectItem } from "@/entities/project/model/types";
import { ExternalLinkIcon, GitHubIcon } from "@/shared/ui/icons";

type ProjectCardProps = {
  project: ProjectItem;
  demoLabel: string;
  githubLabel: string;
};

export default function ProjectCard({
  project,
  demoLabel,
  githubLabel,
}: Readonly<ProjectCardProps>) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-shadow duration-200 hover:shadow-lg">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block h-[200px] shrink-0 overflow-hidden bg-bg"
      >
        {project.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <h3 className="absolute inset-x-0 bottom-0 p-5 text-lg font-semibold tracking-tight text-white">
          {project.title}
        </h3>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((item) => (
            <span
              key={item}
              className="inline-flex items-center rounded-full border border-border px-2.5 py-1 text-xs font-medium text-ink"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-accent/90 [&>svg]:h-3.5 [&>svg]:w-3.5"
            >
              <ExternalLinkIcon />
              {demoLabel}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-accent [&>svg]:h-3.5 [&>svg]:w-3.5"
            >
              <GitHubIcon />
              {githubLabel}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
