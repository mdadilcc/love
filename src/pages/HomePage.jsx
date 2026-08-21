import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import ThreeHeroCanvas from "../components/ThreeHeroCanvas";
import ThreeTagStudio from "../components/ThreeTagStudio";
import DropCountdown from "../components/DropCountdown";
import ProductCard from "../components/ProductCard";
import EditorialJournal from "../components/EditorialJournal";
import PetUGCWall from "../components/PetUGCWall";
import { ArrowRight, Sparkles, ShieldCheck, Ruler, ChevronRight } from "lucide-react";

export default function HomePage() {
  const { navigateTo, openFitFinder, activePet } = useStore();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const heroProduct = PRODUCTS[0];

  return (
    <div>
      {/* 3D Immersive Hero Section */}
      <section
        onMouseMove={handleMouseMove}
        className="relative min-h-[92vh] bg-[#F4F0E9] border-b border-[#D8CFC2] overflow-hidden flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 select-none"
      >
        <ThreeHeroCanvas />

        <div className="relative max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          <div
            className="lg:col-span-6 z-20 transition-transform duration-500 ease-out"
            style={{ transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)` }}
          >
            <div className="inline-flex items-center space-x-2 bg-[#E4DCD1] border border-[#D8CFC2] px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider text-[#3A2E27] mb-6 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6F3C] animate-ping" />
              <span className="font-bold">Autumn / Winter 2026 Collection</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#3A2E27] leading-[1.06] tracking-tight">
              Haute Paws & <br />
              <span className="italic font-normal text-[#7B4F6E]">High Spirits.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#7A6F65] max-w-xl font-normal leading-relaxed">
              Spatial commerce tailored for companions of distinction. Re-engineered sherpa fleece, waterproof biothane walk sets, and 3D laser-engraved hardware crafted for your pet anatomical profile.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigateTo("shop")}
                className="bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] px-8 py-4 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-3 group"
              >
                <span>Explore The Collection</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById("tag-studio-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#E4DCD1] hover:bg-[#EDE5DB] border border-[#D8CFC2] text-[#3A2E27] px-7 py-4 rounded-full font-bold text-sm transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-[#FF6F3C]" />
                <span>3D Engraving Studio</span>
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-[#D8CFC2] flex flex-wrap items-center gap-6 text-xs text-[#7A6F65] font-mono">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#3DDC84]" />
                <span className="font-semibold">Veterinary Ergonomics</span>
              </div>
              <div className="flex items-center space-x-2">
                <Ruler className="w-4 h-4 text-[#FF6F3C]" />
                <span className="font-semibold">Breed Fit Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Card */}
          <div
            className="lg:col-span-6 relative flex items-center justify-center z-10 transition-transform duration-700 ease-out"
            style={{ transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)` }}
          >
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden bg-[#E4DCD1] border border-[#D8CFC2] shadow-2xl group">
              <img
                src={heroProduct.images.hero}
                alt="Editorial Pet Model"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E27]/70 via-transparent to-transparent pointer-events-none" />

              <div
                onClick={() => navigateTo("product", heroProduct.id)}
                className="absolute bottom-6 left-6 right-6 bg-[#F4F0E9]/95 backdrop-blur-md p-4 rounded-2xl border border-[#D8CFC2] shadow-xl flex items-center justify-between cursor-pointer hover:bg-[#F4F0E9] hover:scale-[1.02] transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#E4DCD1] border border-[#D8CFC2] flex-shrink-0">
                    <img src={heroProduct.images.detail} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-[#FF6F3C] uppercase tracking-wider font-bold">
                      Drop 01 Highlight
                    </span>
                    <h3 className="text-sm font-bold text-[#3A2E27] line-clamp-1">
                      {heroProduct.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#7A6F65]">
                      $${heroProduct.price} USD • <span className="text-[#3DDC84] font-bold">98% Fit Match</span>
                    </span>
                  </div>
                </div>

                <div className="bg-[#3A2E27] text-[#F4F0E9] p-3 rounded-full hover:bg-[#FF6F3C] transition-colors flex-shrink-0 shadow-md">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              <div className="absolute top-6 right-6 bg-[#F4F0E9]/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D8CFC2] text-[11px] font-mono font-bold text-[#3A2E27] shadow-sm">
                ✨ 300 UNITS ONLY
              </div>
            </div>
          </div>
        </div>
      </section>

      <DropCountdown />

      {/* Curated Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8CFC2]">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#FF6F3C] mb-2 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Atelier</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3A2E27] tracking-tight">
              Featured Wardrobe & Lifestyle Pieces
            </h2>
            <p className="mt-2 text-sm text-[#7A6F65] max-w-xl">
              Non-toxic materials, hypoallergenic brass hardware, and ergonomic joint relief.
            </p>
          </div>

          <button
            onClick={() => navigateTo("shop")}
            className="self-start md:self-auto bg-[#3A2E27] hover:bg-[#4A3B32] text-[#F4F0E9] px-7 py-3.5 rounded-full text-xs font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2 transition-all"
          >
            <span>View All Curations</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <ThreeTagStudio />
      <EditorialJournal />
      <PetUGCWall />
    </div>
  );
}
