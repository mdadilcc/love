import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Sparkles, SlidersHorizontal, ArrowLeft } from "lucide-react";

export default function ShopPage() {
  const {
    activeCategory,
    setActiveCategory,
    activePetFilter,
    setActivePetFilter,
    searchQuery,
    setSearchQuery,
    openFitFinder,
    activePet,
    navigateTo
  } = useStore();

  const [sortBy, setSortBy] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(200);

  const categories = [
    { id: "all", label: "All Pieces" },
    { id: "apparel", label: "Apparel & Fits" },
    { id: "walk-travel", label: "Walk & Travel" },
    { id: "living", label: "Beds & Living" },
    { id: "toys", label: "Enrichment" },
    { id: "grooming", label: "Grooming Elixirs" },
    { id: "drops", label: "Limited Drops" }
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (activePetFilter !== "all" && p.petType !== "both" && p.petType !== activePetFilter) return false;
    if (p.price > maxPrice) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb / Top Bar */}
      <div className="flex items-center justify-between pb-6 border-b border-line-hairline">
        <button
          onClick={() => navigateTo("home")}
          className="flex items-center space-x-2 text-xs font-mono text-ink-muted hover:text-ink-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <button
          onClick={openFitFinder}
          className="bg-canvas-surface hover:bg-canvas-card border border-line-hairline px-3.5 py-1.5 rounded-full text-xs font-semibold text-ink-primary shadow-warm-sm flex items-center space-x-1.5"
        >
          <span>🐾 Fit Profile: <strong>{activePet.name} ({activePet.breed})</strong></span>
        </button>
      </div>

      {/* Header */}
      <div className="mt-8 mb-10">
        <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-accent-primary mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Atelier Catalog</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-ink-primary tracking-tight">
          Shop All Curations
        </h1>
        <p className="text-sm text-ink-muted mt-2 max-w-2xl">
          Browse handcrafted pet apparel, ergonomic biothane walk gear, memory foam loungers, and custom 3D engraved tags.
        </p>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-canvas-surface/70 border border-line-hairline p-4 rounded-2xl mb-10">
        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-ink-primary text-canvas-base shadow-warm-sm"
                  : "bg-canvas-base hover:bg-canvas-card text-ink-muted hover:text-ink-primary border border-line-hairline"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Species & Sort Filter */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
          <div className="flex items-center space-x-1 bg-canvas-base p-1 rounded-xl border border-line-hairline text-xs font-medium">
            <button
              onClick={() => setActivePetFilter("all")}
              className={`px-3 py-1 rounded-lg ${activePetFilter === "all" ? "bg-ink-primary text-canvas-base" : "text-ink-muted"}`}
            >
              All
            </button>
            <button
              onClick={() => setActivePetFilter("dog")}
              className={`px-3 py-1 rounded-lg ${activePetFilter === "dog" ? "bg-ink-primary text-canvas-base" : "text-ink-muted"}`}
            >
              Dogs
            </button>
            <button
              onClick={() => setActivePetFilter("cat")}
              className={`px-3 py-1 rounded-lg ${activePetFilter === "cat" ? "bg-ink-primary text-canvas-base" : "text-ink-muted"}`}
            >
              Cats
            </button>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-canvas-base border border-line-hairline text-ink-primary text-xs rounded-xl px-3 py-2 font-medium"
          >
            <option value="featured">Featured Collection</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-canvas-surface/40 rounded-3xl border border-dashed border-line-hairline">
          <p className="font-serif text-xl font-bold text-ink-primary">No products match your current filters</p>
          <button
            onClick={() => {
              setActiveCategory("all");
              setActivePetFilter("all");
              setSearchQuery("");
            }}
            className="mt-4 bg-ink-primary text-canvas-base px-6 py-2.5 rounded-full text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
