"use client";

import { useEffect } from "react";
import { Toaster as Sonner } from "sonner";
import { toast } from "sonner";

const FLASH_TOAST_KEY = "bajrang:flash-toast";

export function notifyAfterNavigation(message: string, type: "success" | "error" = "success") {
  sessionStorage.setItem(FLASH_TOAST_KEY, JSON.stringify({ message, type }));
}

export function Toaster() {
  useEffect(() => {
    const pendingToast = sessionStorage.getItem(FLASH_TOAST_KEY);
    if (!pendingToast) return;

    sessionStorage.removeItem(FLASH_TOAST_KEY);
    try {
      const { message, type } = JSON.parse(pendingToast) as { message: string; type: "success" | "error" };
      toast[type](message);
    } catch {
      // Ignore malformed flash notifications.
    }
  }, []);

  return (
    <Sonner
      position="top-left"
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast: "sonner-toast-progress !rounded-xl !border !shadow-lg",
          title: "!text-lg !font-semibold",
          description: "!text-sm"
        }
      }}
    />
  );
}
