import React from "react";
import { Heart, ShieldCheck, Leaf, Globe } from "lucide-react";
import { useStore } from "../store/useStore";

export default function Footer() {
  const { navigateTo } = useStore();

  return (
    <footer className="bg-canvas-surface border-t border-line-hairline text-ink-primary pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line-hairline">
        {/* Brand Col */}
        <div className="md:col-span-5 space-y-4">
          <span className="font-serif text-3xl font-extrabold tracking-tight text-ink-primary cursor-pointer" onClick={() => navigateTo("home")}>
            PAWHAUS
          </span>
          <p className="text-xs text-ink-muted max-w-sm leading-relaxed">
            The next-generation spatial commerce house for pets and their humans. Engineered with veterinary ergonomics, non-toxic textiles, and zero compromises on aesthetic grace.
          </p>
          <div className="flex items-center space-x-2 text-xs font-mono text-ink-primary">
            <Heart className="w-4 h-4 text-accent-primary" />
            <span>2% of all proceeds fund local animal rescue shelters.</span>
          </div>
        </div>

        {/* Links */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-primary">Collection</h4>
          <ul className="space-y-2 text-xs text-ink-muted font-medium">
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Apparel & Fits</button></li>
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Biothane Walk Sets</button></li>
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Orthopedic Loungers</button></li>
            <li>
              <button
                onClick={() => {
                  navigateTo("home");
                  setTimeout(() => {
                    const el = document.getElementById("tag-studio-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="hover:text-ink-primary"
              >
                3D Tag Engraver
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-primary">Atelier & Care</h4>
          <ul className="space-y-2 text-xs text-ink-muted font-medium">
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Breed Sizing Matrix</button></li>
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Non-Toxic Guarantee</button></li>
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Free 30-Day Exchanges</button></li>
            <li><button onClick={() => navigateTo("shop")} className="hover:text-ink-primary">Veterinary Partners</button></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-primary">VIP Drop Access</h4>
          <p className="text-xs text-ink-muted">Receive 1-hour early reservation keys for Capsule Drop 02.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-canvas-base border border-line-hairline px-3.5 py-2.5 rounded-xl text-xs text-ink-primary w-full focus:outline-none focus:ring-1 focus:ring-accent-primary"
            />
            <button className="bg-ink-primary hover:bg-ink-primary/90 text-canvas-base text-xs font-semibold px-4 py-2.5 rounded-xl shadow-warm-sm transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-ink-muted gap-4">
        <div>
          © 2026 PAWHAUS Atelier Inc. All rights reserved. Crafted for modern companions.
        </div>
        <div className="flex items-center space-x-4">
          <span>Privacy Protocol</span>
          <span>Terms of Service</span>
          <span>Accessibility (WCAG 2.2 AA)</span>
        </div>
      </div>
    </footer>
  );
}
