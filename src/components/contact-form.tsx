"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  company: z.string().min(2, "Please enter your company."),
  priority: z.string().min(10, "Share a little more about the priority."),
  urgency: z.string().min(1, "Please select a timeframe.")
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      priority: "",
      urgency: ""
    }
  });

  async function onSubmit(values: ContactValues) {
    setStatus("idle");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    setStatus("success");
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-5 rounded-lg border border-mist bg-white p-6"
      noValidate
    >
      <Field label="Name" error={errors.name?.message}>
        <input
          className="form-input"
          {...register("name")}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
        />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input
          className="form-input"
          {...register("email")}
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
        />
      </Field>
      <Field label="Company" error={errors.company?.message}>
        <input
          className="form-input"
          {...register("company")}
          autoComplete="organization"
          aria-invalid={Boolean(errors.company)}
        />
      </Field>
      <Field label="Priority" error={errors.priority?.message}>
        <textarea
          className="form-input min-h-32 resize-y"
          {...register("priority")}
          aria-invalid={Boolean(errors.priority)}
          placeholder="What operational, retention, or subscription challenge should we understand first?"
        />
      </Field>
      <Field label="Timeframe" error={errors.urgency?.message}>
        <select
          className="form-input"
          {...register("urgency")}
          aria-invalid={Boolean(errors.urgency)}
        >
          <option value="">Select a timeframe</option>
          <option value="This month">This month</option>
          <option value="This quarter">This quarter</option>
          <option value="Exploring options">Exploring options</option>
        </select>
      </Field>
      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden />
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
      {status === "success" && (
        <p className="rounded-md bg-mist p-3 text-sm text-ink" role="status">
          Message received. The next best step is also available on the scheduling page.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-700" role="alert">
          The message could not be sent. Please try again or email the team directly.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      <div className="[&_.form-input]:w-full [&_.form-input]:rounded-md [&_.form-input]:border [&_.form-input]:border-mist [&_.form-input]:bg-white [&_.form-input]:px-4 [&_.form-input]:py-3 [&_.form-input]:text-base [&_.form-input]:text-ink [&_.form-input]:outline-none [&_.form-input]:transition [&_.form-input]:focus:border-teal [&_.form-input]:focus:ring-2 [&_.form-input]:focus:ring-teal/20">
        {children}
      </div>
      {error && (
        <span className="text-sm font-normal text-red-700" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
