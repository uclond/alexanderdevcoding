import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { withBasePath } from "@/lib/base-path";
import { ArrowUpRightIcon } from "./icons";

const accentText: Record<Project["accent"], string> = {
  accent: "text-accent",
  violet: "text-violet",
  cyan: "text-cyan",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="glass glass-hover group flex flex-col overflow-hidden rounded-3xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-elevated">
        <Image
          src={withBasePath(project.image)}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-medium uppercase tracking-wider ${accentText[project.accent]}`}>
            {project.category}
          </span>
          <ArrowUpRightIcon className="h-4 w-4 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
        </div>
        <h3 className="mt-3 text-xl font-medium tracking-tight">{project.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
