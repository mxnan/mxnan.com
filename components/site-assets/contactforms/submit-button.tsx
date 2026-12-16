"use client";

import { Loader2, MailCheck, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { durations, easeOutPoints } from "@/lib/motion/easings";
import { cn } from "@/lib/utils";

import type { FormStatus } from "./use-emailjs-form";

const ICON_TRANSITION = {
  type: "tween" as const,
  duration: durations.fast,
  ease: easeOutPoints,
};

type SubmitButtonProps = Pick<
  ComponentProps<typeof Button>,
  "className" | "size" | "variant"
> & {
  status: FormStatus;
  submitLabel?: string;
  successLabel?: string;
};

/** One submit state machine, reused by every form in this folder. */
export function SubmitButton({
  status,
  submitLabel = "Send message",
  successLabel = "Sent!",
  className,
  size = "lg",
  variant,
}: SubmitButtonProps) {
  const reducedMotion = useReducedMotion();
  const isSubmitting = status === "sending";
  const isSuccessful = status === "success";
  const label = isSubmitting
    ? "Sending…"
    : isSuccessful
      ? successLabel
      : submitLabel;
  const Icon = isSubmitting ? Loader2 : isSuccessful ? MailCheck : Send;
  const iconState = isSubmitting ? "sending" : isSuccessful ? "success" : "idle";

  return (
    <Button
      type="submit"
      size={size}
      variant={variant}
      disabled={isSubmitting}
      className={cn("flex items-center gap-3", className)}
    >
      <span aria-live="polite">{label}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={iconState}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
          transition={reducedMotion ? { duration: 0 } : ICON_TRANSITION}
          className="flex items-center"
        >
          <Icon
            className={cn("size-5", isSubmitting && "animate-spin")}
            aria-hidden="true"
          />
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
