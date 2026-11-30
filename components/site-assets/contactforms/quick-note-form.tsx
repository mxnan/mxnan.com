"use client";

import Image from "next/image";
import { useId } from "react";

import { Field, TextField } from "./form-controls";
import { SubmitButton } from "./submit-button";
import { useEmailJsForm } from "./use-emailjs-form";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80";

/** Layout 03 — compact inline card for a one-line hello. */
export function QuickNoteForm() {
  const id = useId();
  const { formRef, status, onSubmit } = useEmailJsForm();

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="flex flex-col gap-6 rounded-2xl border border-border bg-muted/30 p-5 sm:flex-row sm:items-end sm:p-6"
    >
      <div className="flex shrink-0 items-center gap-3 sm:w-44">
        <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
          <Image
            src={IMAGE_URL}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
            03 / Quick note
          </p>
          <p className="mt-1 text-base leading-tight font-semibold">Just say hi</p>
        </div>
      </div>

      <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.65fr)]">
        <Field id={`${id}-name`} label="Name">
          <TextField
            id={`${id}-name`}
            name="user_name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </Field>
        <Field id={`${id}-email`} label="Email">
          <TextField
            id={`${id}-email`}
            name="user_email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </Field>
        <Field id={`${id}-message`} label="Note">
          <TextField
            id={`${id}-message`}
            name="message"
            placeholder="One line is enough"
            required
          />
        </Field>
      </div>

      <SubmitButton
        status={status}
        submitLabel="Send note"
        successLabel="Note sent"
        className="sm:mb-0.5 sm:self-end"
      />
    </form>
  );
}
