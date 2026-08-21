import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { useStore } from "../store/useStore";
import { CheckCircle2, Sparkles, Package, ArrowRight, ShieldCheck, Heart, Share2 } from "lucide-react";

export default function ThankYouPage() {
  const { lastOrder, navigateTo, activePet } = useStore();

  useEffect(() => {
    // Fire Confetti Explosion
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#FF6F3C", "#3DDC84", "#7B4F6E", "#D4AF37", "#3A2E27"]
    });
  }, []);

  const order = lastOrder || {
    orderId: "PW-982144",
    total: 126.00,
    customer: { petName: activePet?.name || "Miso", email: "companion@atelier.com" },
    date: "August 2026"
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      {/* Celebration Header */}
      <div className="w-20 h-20 rounded-full bg-accent-secondary/20 text-accent-secondary flex items-center justify-center mx-auto mb-6 shadow-warm-sm">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="inline-flex items-center space-x-2 bg-canvas-surface border border-line-hairline px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-accent-primary mb-4 shadow-warm-sm">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Order Confirmed • Drop 01</span>
      </div>

      <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ink-primary tracking-tight">
        Thank You! {order.customer?.petName} is officially in haute style.
      </h1>

      <p className="mt-4 text-base text-ink-muted max-w-xl mx-auto">
        Your order <strong>#{order.orderId}</strong> has been received by our atelier. A confirmation receipt has been sent to <strong>{order.customer?.email}</strong>.
      </p>

      {/* Live Order Timeline */}
      <div className="mt-12 bg-canvas-surface border border-line-hairline rounded-3xl p-6 sm:p-8 text-left shadow-warm-md">
        <h3 className="font-serif text-xl font-bold text-ink-primary mb-6">Delivery & Crafting Timeline</h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
          {[
            { step: "1. Confirmed", desc: "Crafting queue reserved", status: "complete" },
            { step: "2. Laser Engraving", desc: "3D Fiber-laser pass", status: "current" },
            { step: "3. Inspection", desc: "Veterinary ergonomics check", status: "upcoming" },
            { step: "4. Express Transit", desc: "Estimated delivery in 2-3 days", status: "upcoming" }
          ].map((s, idx) => (
            <div key={idx} className="bg-canvas-base border border-line-hairline rounded-2xl p-4">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold mb-1">
                {s.status === "complete" ? (
                  <span className="text-accent-secondary">✓</span>
                ) : s.status === "current" ? (
                  <span className="w-2 h-2 rounded-full bg-accent-primary animate-ping" />
                ) : (
                  <span className="text-ink-muted">•</span>
                )}
                <span className={s.status === "current" ? "text-accent-primary" : "text-ink-primary"}>{s.step}</span>
              </div>
              <p className="text-[11px] text-ink-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* VIP Pet Card Generator Card */}
      <div className="mt-8 bg-gradient-to-r from-accent-tertiary/15 via-canvas-surface to-accent-primary/15 border border-line-hairline rounded-3xl p-8 text-center shadow-warm-lg">
        <span className="text-xs font-mono text-accent-tertiary uppercase font-bold tracking-wider">
          Digital Member Pass
        </span>
        <h3 className="font-serif text-2xl font-bold text-ink-primary mt-1">
          {order.customer?.petName} is Member #PAW-{Math.floor(1000 + Math.random() * 9000)}
        </h3>
        <p className="text-xs text-ink-muted max-w-md mx-auto mt-2">
          You have unlocked 1-hour early access for the upcoming Capsule Drop 02.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => navigateTo("shop")}
            className="bg-accent-primary hover:bg-accent-hover text-canvas-base px-8 py-3.5 rounded-full font-semibold text-xs transition-all shadow-warm-md flex items-center space-x-2"
          >
            <span>Continue Exploring Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
