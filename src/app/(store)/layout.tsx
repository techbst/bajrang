import { StoreShell } from "@/components/layout/store-shell";
import { cookies } from "next/headers";
import { serverEnv } from "@/config/env";
import { DEFAULT_SITE_SETTINGS, normalizeSiteSettings } from "@/components/navigation/site-settings";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetch(`${serverEnv.NEXT_PUBLIC_API_URL || serverEnv.SERVER_API_URL || "http://localhost:3000"}/api/v1/settings`, { cache: "no-store" })
    .then((response) => response.ok ? response.json() : null)
    .then((result) => normalizeSiteSettings(result?.data))
    .catch(() => DEFAULT_SITE_SETTINGS);
  return { title: settings.metaTitle, description: settings.metaDescription };
}

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  const settings = await fetch(`${serverEnv.NEXT_PUBLIC_API_URL || serverEnv.SERVER_API_URL || "http://localhost:3000"}/api/v1/settings`, { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((result) => normalizeSiteSettings(result?.data)).catch(() => DEFAULT_SITE_SETTINGS);
  return <StoreShell
    isAuthenticated={Boolean(session)}
    user={session ? {
      name: safeDecode(cookieStore.get("user_name")?.value) || "My Account",
      email: safeDecode(cookieStore.get("user_email")?.value)
    } : undefined}
    settings={settings}
  >{children}</StoreShell>;
}

function safeDecode(value?: string) {
  if (!value) return "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
