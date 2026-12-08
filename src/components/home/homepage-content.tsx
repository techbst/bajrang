"use client";
import { createContext, useContext, useEffect, useState } from "react";
type HomeContent = Record<string, any>;
const HomepageContext = createContext<HomeContent>({});
export function HomepageContentProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [content, setContent] = useState<HomeContent>({});
  useEffect(() => {
    const backend =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
    fetch(`${backend.replace(/\/$/, "")}/api/v1/homepage`, {
      cache: "no-store"
    })
      .then((response) => response.json())
      .then((result) => {
        if (result?.data?.content) setContent(result.data.content);
        else
          console.error("Homepage content was not returned by the API", result);
      })
      .catch((error) =>
        console.error("Homepage content request failed", error)
      );
  }, []);
  console.log("Homepage content", content);
  return (
    <HomepageContext.Provider value={content}>
      {children}
    </HomepageContext.Provider>
  );
}
export function useHomepageContent<T = any>(section: string, fallback: T): T {
  return (useContext(HomepageContext)[section] as T | undefined) ?? fallback;
}
