import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";
import { Sparkles } from "lucide-react";

export default function ProductGrid() {
  const {
    activeCategory,
    setActiveCategory,
    activePetFilter,
    searchQuery,
    openFitFinder,
    activePet
  } = useStore();

  const [sortBy, setSortBy] = useState("featured");

  const categories = [
    { id: "all", label: "All Curations" },
    { id: "apparel", label: "Apparel & Fits" },
    { id: "walk-travel", label: "Walk & Travel" },
    { id: "living", label: "Beds & Living" },
    { id: "toys", label: "Enrichment & Toys" },
    { id: "grooming", label: "Grooming Elixirs" },
    { id: "drops", label: "Limited Drops" }
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (activePetFilter !== "all" && p.petType !== "both" && p.petType !== activePetFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchCat = p.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <section id="shop-collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-line-hairline">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-accent-primary mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Catalog</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
            Curated For Companions of Distinction
          </h2>
          <p className="mt-2 text-sm text-ink-muted max-w-xl">
            Every piece is tailored to accommodate natural pet anatomy, non-toxic organic textiles, and high-tensile hardware.
          </p>
        </div>

        <button
          onClick={openFitFinder}
          className="self-start md:self-auto bg-canvas-surface hover:bg-canvas-card border border-line-hairline px-4 py-2.5 rounded-full text-xs font-semibold transition-all shadow-warm-sm flex items-center space-x-2"
        >
          <span className="text-accent-primary">🐾</span>
          <span>Sizing for: <strong className="text-ink-primary">{activePet.name} ({activePet.breed})</strong></span>
          <span className="text-accent-primary underline ml-1">Change</span>
        </button>
      </div>

      <div className="mt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-ink-primary text-canvas-base shadow-warm-sm"
                  : "bg-canvas-surface hover:bg-canvas-card text-ink-muted hover:text-ink-primary border border-line-hairline"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3 self-end lg:self-auto">
          <span className="text-xs font-mono text-ink-muted uppercase">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-canvas-surface border border-line-hairline text-ink-primary text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent-primary font-medium"
          >
            <option value="featured">Featured Collection</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-canvas-surface/40 rounded-3xl border border-dashed border-line-hairline mt-8">
          <p className="font-serif text-xl font-bold text-ink-primary">No pieces found matching your criteria</p>
          <p className="text-sm text-ink-muted mt-2">Try clearing your search or switching filters</p>
          <button
            onClick={() => {
              setActiveCategory("all");
              useStore.getState().setActivePetFilter("all");
              useStore.getState().setSearchQuery("");
            }}
            className="mt-6 bg-ink-primary text-canvas-base px-6 py-2.5 rounded-full text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
