"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function ContactForm(_props: { sourceCart: boolean; part?: string }) {
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000"}/api/v1/contact-queries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Unable to submit your enquiry.");
      form.reset();
      setStatus("Thanks — your enquiry has been sent. We’ll reply to your email soon.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to submit your enquiry.");
    } finally {
      setBusy(false);
    }
  }

  return <form id="enquiry-form" onSubmit={submit} className="mt-5 grid scroll-mt-28 gap-3 sm:grid-cols-2 sm:gap-4">
    <Field label="Your name" name="name" placeholder="Full name" required />
    <Field label="Business email" name="email" type="email" placeholder="name@company.com" required />
    <Field label="Company" name="company" placeholder="Company name" />
    <Field label="Phone / WhatsApp" name="phone" type="tel" placeholder="+ country code" required />
    <Field label="Country" name="country" placeholder="Destination country" />
    <label className="grid gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">Message<textarea name="message" rows={5} required placeholder="How can we help?" className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/15" /></label>
    <button type="submit" disabled={busy} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md disabled:cursor-wait disabled:opacity-60 sm:col-span-2 sm:w-fit">{busy ? "Sending…" : "Send enquiry"} {!busy && <ArrowRight className="size-4" />}</button>
    {status ? <p role="status" className="text-sm leading-6 text-slate-600 sm:col-span-2">{status}</p> : null}
  </form>;
}

function Field({ label, name, placeholder, type = "text", required = false }: { label: string; name: string; placeholder: string; type?: string; required?: boolean }) {
  return <label className="grid gap-2 text-sm font-semibold text-slate-700">{label}<input name={name} type={type} placeholder={placeholder} required={required} className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/15" /></label>;
}
