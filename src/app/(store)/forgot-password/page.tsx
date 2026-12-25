"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowRight, Building2, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiClientError, apiClient } from "@/lib/api/client";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setSubmitting(true);
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");

    try {
      await apiClient.post("/api/auth/forgot-password", { email });
      setNotice("If an account exists for that email, we’ll send you a password reset link.");
      form.reset();
    } catch (error) {
      const message = error instanceof ApiClientError
        ? error.message
        : "Unable to send your reset link. Please try again.";
      setNotice(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="bg-slate-50">
      {/* <PartsSearchHero /> */}

      <div className="container grid max-w-[1200px] gap-8 pt-28 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.78fr)] lg:items-stretch">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:p-11">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Bajrang Auto Parts · Trade Account</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Forgot your password?</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">Enter the email address linked to your account and we’ll send you a link to reset your password.</p>
          </div>

          <form className="grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" name="email" type="email" placeholder="name@company.com" autoComplete="email" required className="h-11 rounded-lg" />
            </div>
            {notice ? <p role="status" className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm leading-5 text-blue-900">{notice}</p> : null}
            <Button type="submit" disabled={submitting} className="w-full rounded-lg text-sm sm:w-fit">
              {submitting ? "Sending link…" : "Send reset link"}<ArrowRight className="size-4" />
            </Button>
          </form>

          <p className="mt-7 border-t border-slate-100 pt-6 text-sm text-slate-600">
            Remembered your password?{" "}
            <Link href="/login" className="font-bold text-primary transition-colors hover:text-blue-800">Back to sign in</Link>
          </p>
          <p className="mt-5 text-xs leading-5 text-slate-400">Your account is secured with Bajrang Auto Parts authentication.</p>
        </section>

        <aside className="relative overflow-hidden rounded-2xl bg-[#101d2d] p-7 text-white sm:p-9 lg:p-11">
          <div className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative -mx-7 -mt-7 mb-7 h-48 overflow-hidden sm:-mx-9 sm:-mt-9 sm:h-56 lg:-mx-11 lg:-mt-11 lg:h-64">
            <Image src="/img/home/form_sbu.webp" alt="Bajrang Auto Parts trade support team" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101d2d]/90 via-[#101d2d]/15 to-transparent" />
            <p className="absolute inset-x-5 bottom-4 text-xs font-bold uppercase tracking-[0.16em] text-white sm:inset-x-7">Automotive parts sourcing for trade</p>
          </div>
          <div className="relative">
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">For parts businesses</p>
            <h2 className="mt-3 max-w-sm text-3xl font-bold leading-tight tracking-tight">A reliable supply partner for your business.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">Keep your sourcing organized with trade-focused support for automotive, motorcycle, tractor and commercial vehicle parts.</p>
            <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
              <Benefit icon={<Truck />} text="Global sourcing and export support" />
              <Benefit icon={<ShieldCheck />} text="Parts availability and quote assistance" />
              <Benefit icon={<Building2 />} text="One account for your business enquiries" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Benefit({ icon, text }: { icon: React.ReactNode; text: string }) {
  return <div className="flex items-center gap-3 text-sm font-medium text-slate-200"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-blue-200 [&>svg]:size-4">{icon}</span>{text}</div>;
}
