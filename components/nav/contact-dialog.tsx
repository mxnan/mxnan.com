"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProjectBriefForm } from "@/components/site-assets/contactforms/project-brief-form";

/** Opens the contact form in a dialog. Pass the element that should trigger it. */
export function ContactDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="block max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-[30rem] gap-0 overflow-y-auto rounded-2xl border border-border bg-card p-0 text-foreground shadow-[0_24px_64px_-24px_rgb(0_0_0/0.35)] ring-0 sm:max-w-[30rem]"
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-7 sm:pt-7">
          <div className="min-w-0">
            <DialogTitle className="text-xl font-semibold tracking-[-0.02em] text-foreground">
              Tell me about your project
            </DialogTitle>
            <DialogDescription className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Share a few details and I’ll reply within 48 hours.
            </DialogDescription>
          </div>

          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close contact form"
              className="-mt-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-[color,background-color,scale] duration-(--duration-fast) ease-[var(--ease-out)] hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-95 motion-reduce:transition-none"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </DialogClose>
        </div>

        <ProjectBriefForm className="px-6 pt-5 pb-6 sm:px-7 sm:pb-7" />
      </DialogContent>
    </Dialog>
  );
}
