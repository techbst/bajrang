"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ClipboardList, LockKeyhole, LogOut, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { logout } from "@/lib/api/auth";
import { notifyAfterNavigation } from "@/components/ui/sonner";
import { PartsSearchHero } from "../catalogue/parts-search-hero";

export function AccountDashboard() {
  const [loggingOut, setLoggingOut] = useState(false);
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") === "history" ? "history" : "profile");
  const [profile, setProfile] = useState<{ name: string; company: string; email: string; phone: string; gst: string } | null>(null);

  useEffect(() => {
    const readCookie = (name: string) => {
      const item = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${name}=`));
      if (!item) return "";
      try { return decodeURIComponent(item.slice(name.length + 1)); } catch { return item.slice(name.length + 1); }
    };
    setProfile({
      name: readCookie("user_name"),
      company: readCookie("user_company"),
      email: readCookie("user_email"),
      phone: readCookie("user_phone"),
      gst: readCookie("user_gst")
    });
  }, []);

  useEffect(() => {
    const tab = searchParams.get("tab");
    setActiveTab(tab === "history" ? "history" : "profile");
  }, [searchParams]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
    } catch {
      // Clear the local session and return to sign-in even if the API is unavailable.
    } finally {
      document.cookie = "session=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "user_name=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "user_email=; Path=/; Max-Age=0; SameSite=Lax";
      notifyAfterNavigation("You’ve been signed out.");
      window.location.assign("/login");
    }
  }

  return (
    <main className="min-h-[65vh] bg-slate-50 pb-14">
      {/* <PartsSearchHero /> */}
      <div className="container pt-28">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Bajrang Auto Parts</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">My Account</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Manage your business profile and keep track of your quote requests.</p>
          </div>
          <Button type="button" variant="outline" onClick={handleLogout} disabled={loggingOut} className="w-full gap-2 border-slate-300 bg-white text-slate-700 hover:border-primary hover:bg-primary hover:text-white sm:w-auto">
            <LogOut aria-hidden="true" className="size-4" />
            {loggingOut ? "Signing out…" : "Logout"}
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 sm:w-fit">
            <TabsTrigger value="profile" className="gap-2 rounded-lg px-4 py-3 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-none">
              <UserRound aria-hidden="true" className="size-4" /> Profile Details
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2 rounded-lg px-4 py-3 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-none">
              <ClipboardList aria-hidden="true" className="size-4" /> Request History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-0 space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-6 border-b border-slate-100 pb-5">
                <h2 className="text-xl font-bold text-slate-950">Profile details</h2>
                <p className="mt-1 text-sm text-slate-500">Update the business and contact details linked to your account.</p>
              </div>
              <form className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <ProfileField id="company" label="Company name" placeholder="Your business name" autoComplete="organization" value={profile?.company} />
                <ProfileField id="contact-name" label="Contact person" placeholder="Full name" autoComplete="name" value={profile?.name} />
                <ProfileField id="email" label="Business email" type="email" placeholder="name@company.com" autoComplete="email" value={profile?.email} />
                <ProfileField id="phone" label="Phone number" type="tel" placeholder="+91 00000 00000" autoComplete="tel" value={profile?.phone} />
                <ProfileField id="gst" label="GST / Tax ID" placeholder="Enter your business tax ID" required={false} value={profile?.gst} />
                <div className="flex items-end sm:justify-end">
                  <Button type="button" className="w-full sm:w-auto">Save Profile</Button>
                </div>
              </form>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/5 text-primary"><LockKeyhole className="size-5" /></span>
                <div>
                  <h2 className="text-xl font-bold text-slate-950">Change password</h2>
                  <p className="mt-1 text-sm text-slate-500">Choose a new password with at least 8 characters.</p>
                </div>
              </div>
              <form className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <ProfileField id="current-password" label="Current password" type="password" placeholder="Enter current password" autoComplete="current-password" />
                <span className="hidden sm:block" aria-hidden="true" />
                <ProfileField id="new-password" label="New password" type="password" placeholder="Create a new password" autoComplete="new-password" />
                <ProfileField id="confirm-password" label="Confirm new password" type="password" placeholder="Re-enter new password" autoComplete="new-password" />
                <div className="sm:col-span-2">
                  <Button type="submit">Update Password</Button>
                </div>
              </form>
            </section>
          </TabsContent>

          <TabsContent value="history" className="mt-0">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5 sm:px-8 sm:py-6">
                <h2 className="text-xl font-bold text-slate-950">Request history</h2>
                <p className="mt-1 text-sm text-slate-500">Review the quote requests you have submitted.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th scope="col" className="px-5 py-4 sm:px-8">S. No.</th>
                      <th scope="col" className="px-5 py-4">Date</th>
                      <th scope="col" className="px-5 py-4">Request ID</th>
                      <th scope="col" className="px-5 py-4">Parts</th>
                      <th scope="col" className="px-5 py-4 sm:px-8">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td colSpan={5} className="px-5 py-16 text-center sm:px-8">
                      <ClipboardList className="mx-auto size-9 text-slate-300" />
                      <p className="mt-3 font-semibold text-slate-700">No quote requests yet</p>
                      <p className="mt-1 text-sm text-slate-500">Your submitted requests will appear here.</p>
                    </td></tr>
                  </tbody>
                </table>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

function ProfileField({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  required = true,
  value
}: {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
  value?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input key={value === undefined ? "loading" : `loaded-${id}`} id={id} name={id} type={type} placeholder={placeholder} autoComplete={autoComplete} required={required} minLength={type === "password" ? 8 : undefined} defaultValue={value} className="h-11 rounded-lg" />
    </div>
  );
}
