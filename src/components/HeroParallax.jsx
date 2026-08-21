import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import { Sparkles, ArrowRight, ShieldCheck, Tag, Ruler } from "lucide-react";

export default function HeroParallax() {
  const { openProductModal, openFitFinder } = useStore();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const heroProduct = PRODUCTS[0]; // Sherpa Aviator Vest

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] bg-canvas-base border-b border-line-hairline overflow-hidden flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none"
    >
      {/* L0 Background Texture Grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
          backgroundImage: "radial-gradient(#3A2E27 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* L1 Atmospheric Ambient Lighting */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/10 rounded-full blur-3xl pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * 30}px), calc(-50% + ${mousePos.y * 30}px))`
        }}
      />

      <div className="relative max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Editorial Headline & Actions */}
        <div
          className="lg:col-span-6 z-20 transition-transform duration-500 ease-out"
          style={{
            transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-canvas-surface border border-line-hairline px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider text-ink-primary mb-6 shadow-warm-sm">
            <span className="w-2 h-2 rounded-full bg-accent-primary animate-ping" />
            <span>Autumn / Winter 2026 Collection</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ink-primary leading-[1.08] tracking-tight">
            Haute Paws & <br />
            <span className="italic font-normal text-accent-tertiary">High Spirits.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ink-muted max-w-xl font-normal leading-relaxed">
            Where runway poise meets internet pet culture. Architectural sherpa fits, veterinary-engineered biothane walk gear, and bespoke 3D-engraved ID tags designed specifically for your pet unique morphology.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById("shop-collection");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-accent-primary hover:bg-accent-hover text-canvas-base px-7 py-4 rounded-full font-semibold text-sm transition-all shadow-warm-md flex items-center space-x-3 group"
            >
              <span>Explore Drop 01</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => {
                const studioEl = document.getElementById("tag-studio-section");
                if (studioEl) studioEl.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-canvas-surface hover:bg-canvas-card border border-line-hairline text-ink-primary px-6 py-4 rounded-full font-semibold text-sm transition-all shadow-warm-sm flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-accent-primary" />
              <span>Launch 3D Tag Studio</span>
            </button>
          </div>

          {/* Value Props Strip */}
          <div className="mt-10 pt-6 border-t border-line-hairline flex flex-wrap items-center gap-6 text-xs text-ink-muted font-mono">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-accent-secondary" />
              <span>Vet-Approved Ergonomics</span>
            </div>
            <div className="flex items-center space-x-2">
              <Ruler className="w-4 h-4 text-accent-primary" />
              <span>Breed-Specific Fit Guarantee</span>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Plane 2.5D Editorial Pet Hero Canvas */}
        <div
          className="lg:col-span-6 relative flex items-center justify-center z-10 transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`
          }}
        >
          {/* Card Container with Soft Shadow */}
          <div className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden bg-canvas-surface border border-line-hairline shadow-warm-xl group">
            {/* L3 Subject: High-Resolution Pet Editorial Model */}
            <img
              src={heroProduct.images.hero}
              alt="Editorial Pet Model wearing PAWHAUS Sherpa Vest"
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
            />

            {/* Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/60 via-transparent to-transparent pointer-events-none" />

            {/* L4 Floating Interactive Product Hotspot */}
            <div
              onClick={() => openProductModal(heroProduct)}
              className="absolute bottom-6 left-6 right-6 bg-canvas-base/95 backdrop-blur-md p-4 rounded-2xl border border-line-hairline shadow-warm-lg flex items-center justify-between cursor-pointer hover:bg-canvas-base transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-canvas-surface border border-line-hairline flex-shrink-0">
                  <img src={heroProduct.images.detail} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-accent-primary uppercase tracking-wider">
                    Featured Fit
                  </span>
                  <h3 className="text-sm font-bold text-ink-primary line-clamp-1">
                    {heroProduct.name}
                  </h3>
                  <span className="text-xs font-semibold text-ink-muted">
                    $${heroProduct.price} USD • <span className="text-accent-secondary font-medium">98% Fit Match</span>
                  </span>
                </div>
              </div>

              <div className="bg-ink-primary text-canvas-base p-2.5 rounded-full hover:bg-accent-primary transition-colors flex-shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Top Floating Badge */}
            <div className="absolute top-6 right-6 bg-canvas-base/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-line-hairline text-[11px] font-mono font-bold text-ink-primary shadow-warm-sm">
              ✨ 300 UNITS ONLY
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
