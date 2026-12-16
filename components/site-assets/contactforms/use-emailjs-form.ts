"use client";

import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

export type FormStatus = "idle" | "sending" | "success" | "error";

/** Shared EmailJS submit flow for every contact form. */
export function useEmailJsForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS environment variables are missing.");
      toast.error("Email service is not configured.");
      return;
    }

    setStatus("sending");

    try {
      // Load the EmailJS client on submit so the dialog itself opens instantly.
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      formRef.current.reset();
      setStatus("success");
      toast.success("Email sent successfully");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      toast.error("Error sending email");
    }
  };

  return {
    formRef,
    status,
    onSubmit,
    isSubmitting: status === "sending",
    isSuccessful: status === "success",
  };
}
