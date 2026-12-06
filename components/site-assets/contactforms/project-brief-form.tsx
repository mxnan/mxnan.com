"use client";

import { useId } from "react";

import {
  Field,
  SelectField,
  TextAreaField,
  TextField,
} from "./form-controls";
import { SubmitButton } from "./submit-button";
import { useEmailJsForm } from "./use-emailjs-form";

export function ProjectBriefForm() {
  const id = useId();
  const { formRef, status, onSubmit } = useEmailJsForm();

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="rounded-xl border border-border bg-card p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Name">
          <TextField
            id={`${id}-name`}
            name="user_name"
            autoComplete="name"
            placeholder="Your name"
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
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-company`} label="Company (optional)">
          <TextField
            id={`${id}-company`}
            name="company"
            autoComplete="organization"
            placeholder="Company or project name"
          />
        </Field>

        <Field id={`${id}-timeline`} label="Timeline">
          <SelectField id={`${id}-timeline`} name="timeline" defaultValue="">
            <option value="" disabled>
              Pick a range
            </option>
            <option value="1-2 weeks">1–2 weeks</option>
            <option value="2-6 weeks">2–6 weeks</option>
            <option value="flexible">Flexible</option>
          </SelectField>
        </Field>
      </div>

      <Field id={`${id}-message`} label="What are you building?" className="mt-5">
        <TextAreaField
          id={`${id}-message`}
          name="message"
          rows={5}
          placeholder="The product, the user, the deadline, and anything that is already in place."
          required
        />
      </Field>

      <SubmitButton
        status={status}
        submitLabel="Send the brief"
        successLabel="Brief sent"
        className="mt-6 h-11 w-full sm:w-auto"
      />

      <div aria-live="polite" className="mt-3 min-h-5 text-sm">
        {status === "success" && (
          <p className="text-muted-foreground">
            Thanks. Your brief is in my inbox — expect a reply within 48 hours.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-destructive">
            The message didn&apos;t send. Try again, or email me directly.
          </p>
        )}
      </div>

      <p className="mt-1 text-xs text-muted-foreground">
        No newsletters, no follow-up sequences. Just a reply about your project.
      </p>
    </form>
  );
}
