"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

import { Field, TextAreaField, TextField } from "./form-controls";
import { SubmitButton } from "./submit-button";
import { useEmailJsForm } from "./use-emailjs-form";

export function ProjectBriefForm({ className }: { className?: string }) {
  const id = useId();
  const { formRef, status, onSubmit } = useEmailJsForm();

  return (
    <form ref={formRef} onSubmit={onSubmit} className={cn(className)}>
      <div className="space-y-4">
        <Field id={`${id}-name`} label="Name">
          <TextField
            id={`${id}-name`}
            name="user_name"
            autoComplete="name"
            placeholder="Your full name"
            required
          />
        </Field>

        <Field id={`${id}-email`} label="Email address">
          <TextField
            id={`${id}-email`}
            name="user_email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </Field>

        <Field id={`${id}-message`} label="Your project">
          <TextAreaField
            id={`${id}-message`}
            name="message"
            rows={3}
            placeholder="A few lines on the product, timeline, and goals."
            required
          />
        </Field>
      </div>

      <SubmitButton
        status={status}
        submitLabel="Send brief"
        successLabel="Brief sent"
        className="mt-5 h-12 w-full rounded-full px-5 text-sm font-medium"
      />
    </form>
  );
}
