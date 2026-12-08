"use client";

import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";

export function Toast() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] glass-dark rounded-full px-5 py-2.5 text-sm font-semibold flex items-center gap-2.5 max-w-[92vw] shadow-xl pointer-events-none"
    >
      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#FFA333]" aria-hidden="true" />
      <span className="truncate">{toastMessage}</span>
    </div>
  );
}
