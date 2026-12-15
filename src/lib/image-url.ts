/** Resolve backend-relative media paths while leaving absolute and local URLs intact. */
export function getImageUrl(src?: string | null): string {
  if (!src) return "";
  if (/^(?:https?:)?\/\//i.test(src) || src.startsWith("data:") || src.startsWith("blob:")) return src;

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/+$/, "");
  if (!backendUrl || src.startsWith("/img/") || src.startsWith("/icons/") || src.startsWith("/flags/")) return src;

  return `${backendUrl}/${src.replace(/^\/+/, "")}`;
}
