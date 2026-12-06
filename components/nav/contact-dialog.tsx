"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// The form (and EmailJS) is only needed once the dialog opens, so keep it out
// of the initial bundle that ships with the header on every page.
const ProjectBriefForm = dynamic(
  () =>
    import("@/components/site-assets/contactforms/project-brief-form").then(
      (mod) => mod.ProjectBriefForm,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="p-8 text-sm text-muted-foreground">Loading form…</div>
    ),
  },
);

/** Opens the contact form in a dialog. Pass the element that should trigger it. */
export function ContactDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-xl gap-0 overflow-y-auto p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">
          Let’s talk about your project
        </DialogTitle>
        <DialogDescription className="sr-only">
          Send a short brief and I’ll reply with timing and next steps within 48
          hours.
        </DialogDescription>
        <ProjectBriefForm className="rounded-none border-0 shadow-none" />
      </DialogContent>
    </Dialog>
  );
}
