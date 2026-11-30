import Link from "next/link";
import { categoryLabels, type ProjectItem } from "@/lib/project-types";
import { Tag } from "./ui";

// 색(--tone)은 부모 목록의 tone-cycle 클래스가 순서대로 돌려가며 정해 줍니다.
export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <li>
      <Link
        href={`/projects/${project.slug}`}
        className="hard lift reveal group flex h-full flex-col overflow-hidden rounded-xl border-2 border-foreground bg-card"
      >
        <div className="flex items-center justify-between gap-3 border-b-2 border-foreground bg-[var(--tone,var(--spot-red))] px-5 py-2.5 text-[var(--on-tone,var(--on-red))]">
          <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
            {categoryLabels[project.category]}
            {project.period ? ` · ${project.period}` : ""}
          </span>
          <span
            aria-hidden="true"
            className="text-lg leading-none font-bold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-5 px-5 py-5">
          <div className="flex flex-col gap-2">
            <p className="font-display text-2xl leading-snug text-foreground">{project.title}</p>
            <p className="text-sm leading-6 text-muted">{project.summary}</p>
          </div>
          {project.tech.length > 0 ? (
            <div className="mt-auto flex flex-wrap gap-1.5">
              {project.tech.slice(0, 5).map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          ) : null}
        </div>
      </Link>
    </li>
  );
}
