"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success" | "error";

type Errors = Partial<Record<"name" | "phone" | "service", string>>;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const service = String(form.get("service") || "").trim();

    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[0-9+\s-]{8,15}$/.test(phone)) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!service) nextErrors.service = "Please choose a service.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    // Demo flow only — no backend or email service is connected yet.
    // To go live, wire this submit handler to an email service (e.g. Resend,
    // Formspree) or a serverless API route, then POST `form` there instead.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-[1.5rem] bg-mint/50 p-8">
        <CheckCircle2 className="text-sage-deep" size={28} />
        <h3 className="text-lg font-semibold text-ink">Request received</h3>
        <p className="text-[0.95rem] leading-relaxed text-ink/70">
          This is a demo confirmation — no message was actually sent, since no
          email service or backend is connected yet. For a live site, connect
          this form to an email provider or a server endpoint. In the
          meantime, please call or WhatsApp us directly for a pickup.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-sage-deep underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          <input
            name="name"
            type="text"
            placeholder="Full name"
            className={inputClass(!!errors.name)}
          />
        </Field>
        <Field label="Phone number" error={errors.phone}>
          <input
            name="phone"
            type="tel"
            placeholder="98765 43210"
            className={inputClass(!!errors.phone)}
          />
        </Field>
      </div>

      <Field label="Service needed" error={errors.service}>
        <select name="service" defaultValue="" className={inputClass(!!errors.service)}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Commercial equipment service">Commercial equipment service</option>
        </select>
      </Field>

      <Field label="Pickup address or message (optional)">
        <textarea
          name="message"
          rows={3}
          placeholder="Share your address or any details for the pickup"
          className={inputClass(false)}
        />
      </Field>

      <p className="text-xs leading-relaxed text-ink/50">
        Our team will confirm pickup availability for your area by phone.
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-[0.98rem] font-semibold text-ivory shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:bg-navy-deep disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {status === "submitting" && <Loader2 className="animate-spin" size={18} />}
        {status === "submitting" ? "Sending..." : "Request a Pickup"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink/70">{label}</span>
      {children}
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return `rounded-xl border bg-ivory px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-sage-deep ${
    hasError ? "border-red-400" : "border-ink/15"
  }`;
}
