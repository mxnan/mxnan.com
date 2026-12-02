"use client";

import Image from "next/image";
import { useId } from "react";

import { Field, SelectField, TextAreaField, TextField } from "./form-controls";
import { SubmitButton } from "./submit-button";
import { useEmailJsForm } from "./use-emailjs-form";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80";

/** Layout 02 — wide split panel with a full-height photo. */
export function CollaborationForm() {
  const id = useId();
  const { formRef, status, onSubmit } = useEmailJsForm();

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-64 lg:min-h-full">
          <Image
            src={IMAGE_URL}
            alt="Two people talking through a project together"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white lg:p-9">
            <p className="text-xs font-medium tracking-widest text-white/70 uppercase">
              02 / Collaboration
            </p>
            <h2 className="mt-2 max-w-sm text-2xl font-semibold">
              One project or a long run together.
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-9">
          <h3 className="text-lg font-semibold tracking-tight">Work with me</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Share the shape of the work and I&apos;ll come back with timing.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field id={`${id}-subject`} label="Type of work">
              <SelectField id={`${id}-subject`} name="subject" defaultValue="" required>
                <option value="" disabled>
                  Choose one
                </option>
                <option value="New product">New product</option>
                <option value="Redesign">Redesign</option>
                <option value="Ongoing work">Ongoing work</option>
                <option value="Something else">Something else</option>
              </SelectField>
            </Field>
            <Field id={`${id}-budget`} label="Budget range">
              <SelectField id={`${id}-budget`} name="budget" defaultValue="" required>
                <option value="" disabled>
                  Choose one
                </option>
                <option value="Under $5k">Under $5k</option>
                <option value="$5k – $20k">$5k – $20k</option>
                <option value="$20k+">$20k+</option>
              </SelectField>
            </Field>
          </div>

          <Field id={`${id}-message`} label="About the work" className="mt-4">
            <TextAreaField
              id={`${id}-message`}
              name="message"
              rows={5}
              placeholder="Where are you now, and where do you want to get to?"
              required
              className="max-h-16 h-full"
            />
          </Field>

          <SubmitButton
            status={status}
            submitLabel="Send request"
            successLabel="Request sent"
            className="mt-6"
          />
        </div>
      </div>
    </form>
  );
}
