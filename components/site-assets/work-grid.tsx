import Link from "next/link";
import type { Project, ProjectCover } from "@/lib/projects";
import { cn } from "@/lib/utils";

function Cover({ variant, index }: { variant: ProjectCover; index: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-muted/40">
      <div
        aria-hidden="true"
        className="absolute inset-0 text-foreground opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {variant === "grid" && (
        <>
          <div className="absolute top-[16%] left-[12%] h-[42%] w-[42%] rounded-full border border-foreground/30" />
          <div className="absolute right-[10%] bottom-[14%] h-[46%] w-[28%] bg-foreground" />
          <div className="absolute bottom-[16%] left-[16%] h-px w-[58%] bg-foreground/40" />
        </>
      )}

      {variant === "bars" && (
        <div className="absolute inset-x-[12%] bottom-[16%] flex h-[52%] items-end gap-[6%]">
          {[38, 62, 48, 84, 70, 100].map((height) => (
            <div
              key={height}
              className="flex-1 bg-foreground"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      )}

      {variant === "rings" && (
        <div className="absolute top-1/2 right-[-10%] aspect-square w-[74%] -translate-y-1/2">
          <div className="absolute inset-0 rounded-full border border-foreground/20" />
          <div className="absolute inset-[14%] rounded-full border border-foreground/40" />
          <div className="absolute inset-[30%] rounded-full bg-foreground" />
          <div className="absolute inset-[44%] rounded-full bg-background" />
        </div>
      )}

      <span className="absolute top-5 left-5 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => {
        const content = (
          <>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
              <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02] motion-reduce:transition-none">
                <Cover variant={project.cover} index={index} />
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold tracking-tight">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.summary}
              </p>
            </div>

            <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              {project.tags.join(" · ")}
            </p>
          </>
        );

        if (project.href) {
          return (
            <Link
              key={project.name}
              href={project.href}
              className={cn("group block focus-visible:outline-2 focus-visible:outline-ring")}
            >
              {content}
            </Link>
          );
        }

        return (
          <article key={project.name}>
            {content}
          </article>
        );
      })}
    </div>
  );
}
