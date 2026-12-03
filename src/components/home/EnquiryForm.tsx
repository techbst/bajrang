"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const inputClass = "h-11 rounded-md border-[#dbe3ec] bg-white text-sm text-[#172033] placeholder:text-[#64748b] focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring";

export function EnquiryForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus(null);
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000"}/api/v1/enquiries`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries())) });
    const result = await response.json().catch(() => ({})); setBusy(false);
    if (!response.ok) { setStatus(result.error || "Unable to submit your enquiry."); return; }
    event.currentTarget.reset(); setStatus("Thanks — your enquiry has been sent. Our team will contact you soon.");
  }
  return <form onSubmit={submit} className="mt-6 block w-full min-w-0 rounded-xl border border-border bg-white p-4 shadow-[0_12px_32px_rgba(16,36,74,0.08)] sm:mt-8 sm:p-6 lg:relative lg:z-20 lg:mt-16 lg:p-7"><h2 id="quote-request-title" className="text-[clamp(1.5rem,4vw,1.875rem)] font-bold text-foreground uppercase">Request a Quote</h2><div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2"><Input className={inputClass} name="name" placeholder="Your Name" required /><Input className={inputClass} name="email" type="email" placeholder="Email Address" required /><Input className={inputClass} name="phone" type="tel" placeholder="Phone" required /><Select name="category" label="Product Category" options={["Car Spare Parts", "Motorcycle Spare Parts", "Tractor & HCV Parts", "Other"]} /><Select name="brandType" label="Brand (OEM / Aftermarket)" options={["OEM", "Aftermarket", "Either"]} /><Input className={inputClass} name="partDetails" placeholder="Part Details / Inquiry" /><textarea name="message" placeholder="Type Your Message" rows={5} required className="min-h-32 min-w-0 resize-y rounded-md border border-[#dbe3ec] bg-white px-3 py-3 text-sm text-[#172033] outline-none placeholder:text-[#64748b] focus-visible:ring-2 focus-visible:ring-ring md:col-span-2" /></div>{status ? <p className="mt-4 text-sm font-medium text-primary" role="status">{status}</p> : null}<Button type="submit" disabled={busy} className="mt-6 w-full gap-3 sm:w-auto">{busy ? "Sending…" : "Send your Quote"}<ArrowRight className="size-4" /></Button></form>;
}

function Select({ name, label, options }: { name: string; label: string; options: string[] }) { return <div className="relative min-w-0"><select name={name} aria-label={label} defaultValue="" required className={`${inputClass} w-full appearance-none border px-3 pr-10 [&:valid]:text-[#172033]`}><option value="" disabled>{label}</option>{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" /></div>; }
