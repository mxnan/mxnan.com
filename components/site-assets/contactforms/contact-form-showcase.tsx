import { CollaborationForm } from "./collaboration-form";
import { ProjectBriefForm } from "./project-brief-form";
import { QuickNoteForm } from "./quick-note-form";

/** All contact form layouts, shown together on /contact. */
export function ContactFormShowcase() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="brief-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="brief-heading" className="text-xl font-semibold tracking-tight">
              Project brief
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The whole picture, in one card.
            </p>
          </div>
          <span className="hidden rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground sm:inline">
            Card
          </span>
        </div>
        <ProjectBriefForm />
      </section>

      <section aria-labelledby="collab-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="collab-heading" className="text-xl font-semibold tracking-tight">
              Collaboration
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              More context, more room to explain.
            </p>
          </div>
          <span className="hidden rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground sm:inline">
            Split screen
          </span>
        </div>
        <CollaborationForm />
      </section>

      <section aria-labelledby="note-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="note-heading" className="text-xl font-semibold tracking-tight">
              Quick note
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              No brief needed. A hello will do.
            </p>
          </div>
          <span className="hidden rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground sm:inline">
            Inline
          </span>
        </div>
        <QuickNoteForm />
      </section>
    </div>
  );
}
