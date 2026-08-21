import React from "react";
import { useStore } from "../store/useStore";
import { Sparkles, Check, Info, AlertCircle, X } from "lucide-react";

export default function Toast() {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto bg-canvas-base/95 backdrop-blur-md border border-line-hairline rounded-2xl px-4 py-3 shadow-warm-xl flex items-center space-x-3 max-w-sm animate-bounce"
        >
          {t.type === "success" ? (
            <div className="w-6 h-6 rounded-full bg-accent-secondary/20 text-accent-secondary flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-accent-primary/20 text-accent-primary flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          )}
          <span className="text-xs font-medium text-ink-primary flex-1">{t.message}</span>
          <button
            onClick={() => removeToast(t.id)}
            className="text-ink-muted hover:text-ink-primary p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
