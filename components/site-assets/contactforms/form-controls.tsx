import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

export const inputClassName =
  "mt-2 block w-full min-w-0 rounded-xl border border-input bg-background px-3.5 text-base text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 ease-[var(--ease)] placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50";

type FieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
};

/** Label + control pair. Every form owns its ids via useId(). */
export function Field({ id, label, children, className }: FieldProps) {
  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

export function TextField({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClassName, "h-11", className)} {...props} />;
}

export function TextAreaField({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        inputClassName,
        "min-h-28 resize-none py-2.5 leading-relaxed scrollbar-none",
        className,
      )}
      {...props}
    />
  );
}
