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
        className="block max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-[30rem] gap-0 overflow-y-auto rounded-3xl border border-border bg-card p-0 text-foreground shadow-2xl ring-0 sm:max-w-[30rem]"
      >
        <div className="px-6 pt-6 pr-16 sm:px-7 sm:pt-7 sm:pr-16">
          <DialogTitle className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            Tell me about your project
          </DialogTitle>
          <DialogDescription className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            Share a few details and I’ll reply within 48 hours.
          </DialogDescription>
        </div>

        <ProjectBriefForm className="px-6 pt-5 pb-6 sm:px-7 sm:pb-7" />

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close contact form"
            className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full text-muted-foreground outline-none transition-[color,background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-[0.95] sm:top-4 sm:right-4"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
