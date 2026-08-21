import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, Sparkles, ChevronDown, ChevronUp } from "lucide-react";

export default function ProductModal() {
  const { selectedProduct, closeProductModal, addToCart, wishlist, toggleWishlist, activePet, openFitFinder } = useStore();
  const [selectedColor, setSelectedColor] = useState(selectedProduct?.colors?.[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState(selectedProduct?.sizes?.[0] || "");
  const [activeImageKey, setActiveImageKey] = useState("hero");
  const [openTab, setOpenTab] = useState("materials");

  if (!selectedProduct) return null;

  const isSaved = wishlist.includes(selectedProduct.id);

  const handleAdd = () => {
    addToCart(selectedProduct, {
      color: selectedColor || selectedProduct.colors?.[0]?.name,
      size: selectedSize || selectedProduct.sizes?.[0]
    });
    closeProductModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink-primary/70 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-canvas-base border border-line-hairline rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-warm-xl relative my-auto max-h-[92vh] overflow-y-auto">
        <button
          onClick={closeProductModal}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-canvas-surface text-ink-muted hover:text-ink-primary transition-colors z-20"
          aria-label="Close Product View"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Gallery */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-canvas-surface border border-line-hairline shadow-warm-md">
              <img
                src={selectedProduct.images[activeImageKey] || selectedProduct.images.hero}
                alt={selectedProduct.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Thumbnail Switcher */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { key: "hero", label: "Studio" },
                { key: "onPet", label: "On Pet" },
                { key: "detail", label: "Detail" },
                { key: "flatlay", label: "Flatlay" }
              ].map((thumb) => (
                <button
                  key={thumb.key}
                  onClick={() => setActiveImageKey(thumb.key)}
                  className={`relative aspect-square rounded-xl overflow-hidden border transition-all ${
                    activeImageKey === thumb.key ? "ring-2 ring-accent-primary scale-105" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={selectedProduct.images[thumb.key]} alt="" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 right-1 bg-ink-primary/70 text-canvas-base text-[9px] font-mono py-0.5 rounded text-center">
                    {thumb.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Details */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                <span className="font-mono uppercase tracking-wider">{selectedProduct.category}</span>
                <div className="flex items-center space-x-1 text-accent-primary">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-bold text-ink-primary">{selectedProduct.rating}</span>
                  <span>({selectedProduct.reviewCount} Verified Reviews)</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-ink-primary">
                {selectedProduct.name}
              </h2>
              <p className="text-xs text-ink-muted mt-1">{selectedProduct.subtitle}</p>

              <div className="mt-4 flex items-baseline space-x-3">
                <span className="font-mono text-2xl font-extrabold text-ink-primary">
                  ${selectedProduct.price} USD
                </span>
                {selectedProduct.compareAtPrice && (
                  <span className="font-mono text-sm text-ink-muted line-through">
                    ${selectedProduct.compareAtPrice}
                  </span>
                )}
              </div>

              <p className="mt-4 text-xs text-ink-muted leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Breed Fit Badge */}
              <div className="mt-4 bg-canvas-surface border border-line-hairline p-3 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-accent-secondary" />
                  <span className="text-ink-primary font-medium">Fit match for <strong>{activePet.name} ({activePet.breed})</strong>: Size <strong>{activePet.recommendedSize}</strong></span>
                </div>
                <button onClick={openFitFinder} className="text-accent-primary font-semibold underline text-[11px]">
                  Adjust
                </button>
              </div>

              {/* Color Selector */}
              <div className="mt-5">
                <label className="block text-xs font-mono uppercase font-semibold text-ink-primary mb-2">
                  Color: <span className="font-normal text-ink-muted">{selectedColor || selectedProduct.colors?.[0]?.name}</span>
                </label>
                <div className="flex items-center space-x-2">
                  {selectedProduct.colors?.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-6 h-6 rounded-full border transition-all ${
                        (selectedColor || selectedProduct.colors[0].name) === c.name ? "ring-2 ring-accent-primary scale-110" : ""
                      }`}
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <label className="block text-xs font-mono uppercase font-semibold text-ink-primary mb-2">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizes?.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all ${
                        (selectedSize || selectedProduct.sizes[0]) === s
                          ? "bg-ink-primary text-canvas-base border-ink-primary shadow-warm-sm"
                          : "bg-canvas-surface border-line-hairline text-ink-muted hover:text-ink-primary"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accordion Tabs */}
              <div className="mt-6 border-t border-line-hairline pt-4 space-y-2">
                <div className="border border-line-hairline rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenTab(openTab === "materials" ? "" : "materials")}
                    className="w-full bg-canvas-surface px-4 py-2.5 text-xs font-mono font-bold text-ink-primary flex justify-between items-center text-left"
                  >
                    <span>MATERIALS & NON-TOXIC CERTIFICATION</span>
                    {openTab === "materials" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                  {openTab === "materials" && (
                    <div className="p-4 bg-canvas-base text-xs text-ink-muted space-y-1">
                      {selectedProduct.materials?.map((m, i) => (
                        <div key={i}>• {m}</div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border border-line-hairline rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenTab(openTab === "care" ? "" : "care")}
                    className="w-full bg-canvas-surface px-4 py-2.5 text-xs font-mono font-bold text-ink-primary flex justify-between items-center text-left"
                  >
                    <span>CARE & ERGONOMICS</span>
                    {openTab === "care" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                  {openTab === "care" && (
                    <div className="p-4 bg-canvas-base text-xs text-ink-muted space-y-1">
                      {selectedProduct.care?.map((c, i) => (
                        <div key={i}>• {c}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-line-hairline flex items-center gap-3">
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`p-3.5 rounded-full border transition-all ${
                  isSaved ? "bg-accent-tertiary text-canvas-base border-accent-tertiary" : "bg-canvas-surface border-line-hairline text-ink-primary hover:bg-canvas-card"
                }`}
                title="Save"
              >
                <Heart className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={handleAdd}
                className="flex-1 bg-accent-primary hover:bg-accent-hover text-canvas-base py-3.5 rounded-full font-semibold text-sm transition-all shadow-warm-md flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag • ${selectedProduct.price}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
