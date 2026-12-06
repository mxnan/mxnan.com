"use client";

import Image from "next/image";
import { useId } from "react";

import { cn } from "@/lib/utils";

import { Field, TextAreaField, TextField } from "./form-controls";
import { SubmitButton } from "./submit-button";
import { useEmailJsForm } from "./use-emailjs-form";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80";

/** Layout 01 — image + fields inside one card. */
export function ProjectBriefForm({ className }: { className?: string }) {
  const id = useId();
  const { formRef, status, onSubmit } = useEmailJsForm();

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        className,
      )}
    >
      <div className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="relative min-h-56 md:min-h-full">
          <Image
            src={IMAGE_URL}
            alt="A bright workspace ready for a new project"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <p className="text-xs font-medium tracking-widest text-white/70 uppercase">
              Lets Talk
            </p>
            <h2 className="mt-2 text-xl font-semibold">Start with the details</h2>
            <p className="mt-1 text-sm text-white/80">Tell me what you want to build.</p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <Field id={`${id}-name`} label="Name">
            <TextField
              id={`${id}-name`}
              name="user_name"
              autoComplete="name"
              placeholder="Your full name"
              required
            />
          </Field>

          <Field id={`${id}-email`} label="Email address" className="mt-4">
            <TextField
              id={`${id}-email`}
              name="user_email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </Field>

          <Field id={`${id}-message`} label="Your project" className="mt-4">
            <TextAreaField
              id={`${id}-message`}
              name="message"
              rows={4}
              placeholder="A few lines on the product, timeline, and goals."
              required
              className="max-h-14 h-full"
            />
          </Field>

          <SubmitButton
            status={status}
            submitLabel="Send brief"
            successLabel="Brief sent"
            className="mt-6 w-full"
          />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            A reply lands in your inbox within 48 hours.
          </p>
        </div>
      </div>
    </form>
  );
}
