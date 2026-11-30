"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import { validateEnquiry, type EnquiryInput, type ValidationError } from "@/lib/validators";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  /** "full" (contact page): name, phone, email, service, message.
   *  "compact" (header quick-enquiry modal): name, phone, service only. */
  variant?: "full" | "compact";
  formId?: string;
}

function Field({
  id,
  label,
  type = "text",
  required,
  error,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative mb-6">
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        autoComplete={type === "tel" ? "tel" : type === "email" ? "email" : "name"}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "peer w-full rounded-sm border bg-white px-4 pb-2 pt-6 text-sm text-brand-ink outline-none transition-colors",
          "focus:border-brand-gold-dark focus:ring-2 focus:ring-brand-gold-dark/40",
          error ? "border-red-400" : "border-brand-charcoal/15"
        )}
      />
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-sm text-brand-ink-soft transition-all",
          "peer-focus:top-3 peer-focus:-translate-y-full peer-focus:text-xs peer-focus:text-brand-gold-text",
          "peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:-translate-y-full peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-brand-gold-text"
        )}
      >
        {label} {required && <span className="text-brand-gold-text">*</span>}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ variant = "full", formId = "enquiry-form" }: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const errorFor = (field: keyof EnquiryInput) => errors.find((e) => e.field === field)?.message;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const input: EnquiryInput = { name, phone, email, service, message, company };
    const validation = validateEnquiry(input);
    setErrors(validation);
    if (validation.length) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/submit-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error("Request failed");

      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event: "form_submit", form_id: formId });

      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-8 text-center"
      >
        <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold/10">
          <Check className="h-7 w-7 text-brand-gold-dark" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl text-brand-ink">Thank You</h3>
        <p className="mt-2 text-brand-ink-soft">
          Your enquiry has been received. Our team will get back to you shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Enquiry form">
      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mb-5 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            Something went wrong sending your enquiry. Please try again, or
            reach us directly by phone or WhatsApp.
          </motion.p>
        )}
      </AnimatePresence>

      {/* Honeypot — hidden from real users, bots often fill every field */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input
          id={`${formId}-company`}
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <Field id={`${formId}-name`} label="Full name" required value={name} onChange={setName} error={errorFor("name")} />

      <div className={cn(variant === "full" && "grid gap-0 sm:grid-cols-2 sm:gap-4")}>
        <Field
          id={`${formId}-phone`}
          label="Phone number"
          type="tel"
          required
          value={phone}
          onChange={setPhone}
          error={errorFor("phone")}
        />
        {variant === "full" && (
          <Field id={`${formId}-email`} label="Email address" type="email" value={email} onChange={setEmail} error={errorFor("email")} />
        )}
      </div>

      <div className="relative mb-6">
        <select
          id={`${formId}-service`}
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={cn(
            "peer w-full rounded-sm border bg-white px-4 pb-2 pt-6 text-sm text-brand-ink outline-none transition-colors",
            "focus:border-brand-gold-dark focus:ring-2 focus:ring-brand-gold-dark/40",
            service ? "border-brand-charcoal/15" : "border-brand-charcoal/15",
            service && "pt-6"
          )}
        >
          <option value=""></option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Other">Other / Not sure</option>
        </select>
        <label
          htmlFor={`${formId}-service`}
          className={cn(
            "pointer-events-none absolute left-4 bg-white px-1 text-sm text-brand-ink-soft transition-all",
            service ? "top-3 -translate-y-full text-xs text-brand-gold-text" : "top-1/2 -translate-y-1/2"
          )}
        >
          Service you&rsquo;re interested in (optional)
        </label>
      </div>

      {variant === "full" && (
        <div className="relative mb-6">
          <textarea
            id={`${formId}-message`}
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder=" "
            rows={4}
            className="peer w-full rounded-sm border border-brand-charcoal/15 bg-white px-4 pb-2 pt-6 text-sm text-brand-ink outline-none transition-colors focus:border-brand-gold-dark focus:ring-2 focus:ring-brand-gold-dark/40"
          />
          <label
            htmlFor={`${formId}-message`}
            className="pointer-events-none absolute left-4 top-6 bg-white px-1 text-sm text-brand-ink-soft transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-brand-gold-text peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-brand-gold-text"
          >
            Message
          </label>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-shine relative w-full overflow-hidden rounded-sm bg-gold-gradient px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-brand-charcoal shadow-gold transition-transform hover:-translate-y-0.5 disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}
