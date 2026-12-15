import { StoreShell } from "@/components/layout/store-shell";
import { cookies } from "next/headers";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  return <StoreShell
    isAuthenticated={Boolean(session)}
    user={session ? {
      name: safeDecode(cookieStore.get("user_name")?.value) || "My Account",
      email: safeDecode(cookieStore.get("user_email")?.value)
    } : undefined}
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
