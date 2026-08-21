import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import ThreeProductViewer from "../components/ThreeProductViewer";
import {
  ArrowLeft,
  Star,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Box,
  CreditCard,
  CheckCircle2,
  Truck
} from "lucide-react";

export default function ProductDetailPage() {
  const {
    selectedProductId,
    navigateTo,
    addToCart,
    wishlist,
    toggleWishlist,
    activePet,
    openFitFinder
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");
  const [view3D, setView3D] = useState(false);
  const [activeImageKey, setActiveImageKey] = useState("hero");
  const [openAccordion, setOpenAccordion] = useState("materials");

  const isSaved = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, {
      color: selectedColor || product.colors?.[0]?.name,
      size: selectedSize || product.sizes?.[0]
    });
  };

  const handleBuyNowDirectToCheckout = () => {
    addToCart(product, {
      color: selectedColor || product.colors?.[0]?.name,
      size: selectedSize || product.sizes?.[0]
    });
    navigateTo("checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Navigation */}
      <div className="flex items-center justify-between pb-6 border-b border-[#D8CFC2] mb-8">
        <button
          onClick={() => navigateTo("shop")}
          className="flex items-center space-x-2 text-xs font-mono text-[#7A6F65] hover:text-[#3A2E27] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </button>

        <span className="text-xs font-mono text-[#7A6F65] uppercase">
          SKU: {product.id} • {product.category}
        </span>
      </div>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Visual Column */}
        <div className="lg:col-span-7 space-y-4">
          {view3D ? (
            <ThreeProductViewer product={product} />
          ) : (
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#E4DCD1] border border-[#D8CFC2] shadow-xl group">
              <img
                src={product.images[activeImageKey] || product.images.hero}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-[#F4F0E9]/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D8CFC2] text-xs font-mono font-bold text-[#3A2E27] shadow-sm">
                {product.badge || "Signature Collection"}
              </div>
            </div>
          )}

          {/* Gallery Thumbnails & 3D Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {[
                { key: "hero", label: "Studio" },
                { key: "onPet", label: "On Pet" },
                { key: "detail", label: "Detail" },
                { key: "flatlay", label: "Flatlay" }
              ].map((thumb) => (
                <button
                  key={thumb.key}
                  onClick={() => {
                    setView3D(false);
                    setActiveImageKey(thumb.key);
                  }}
                  className={`relative w-16 h-16 rounded-2xl overflow-hidden border transition-all ${
                    !view3D && activeImageKey === thumb.key ? "ring-2 ring-[#FF6F3C] scale-105 shadow-md" : "opacity-75 hover:opacity-100 border-[#D8CFC2]"
                  }`}
                >
                  <img src={product.images[thumb.key]} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <button
              onClick={() => setView3D(!view3D)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full border text-xs font-mono font-bold transition-all shadow-sm hover:shadow ${
                view3D ? "bg-[#FF6F3C] text-[#F4F0E9] border-[#FF6F3C]" : "bg-[#E4DCD1] text-[#3A2E27] border-[#D8CFC2] hover:bg-[#EDE5DB]"
              }`}
            >
              <Box className="w-4 h-4" />
              <span>{view3D ? "Photo Gallery" : "Inspect in 3D WebGL"}</span>
            </button>
          </div>
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#7A6F65] mb-2">
              <span className="font-mono uppercase tracking-widest text-[#FF6F3C] font-bold">
                {product.category}
              </span>
              <div className="flex items-center space-x-1 text-[#FF6F3C]">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="font-bold text-[#3A2E27]">{product.rating}</span>
                <span>({product.reviewCount} Verified Reviews)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3A2E27] tracking-tight">
              {product.name}
            </h1>
            <p className="text-xs text-[#7A6F65] mt-1 font-medium">{product.subtitle}</p>

            <div className="mt-4 flex items-baseline space-x-3">
              <span className="font-mono text-3xl font-extrabold text-[#3A2E27]">
                $${product.price} USD
              </span>
              {product.compareAtPrice && (
                <span className="font-mono text-base text-[#7A6F65] line-through">
                  $${product.compareAtPrice}
                </span>
              )}
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#7A6F65] leading-relaxed font-normal">
              {product.description}
            </p>
          </div>

          {/* Morphological Breed Fit Match */}
          <div className="bg-[#E4DCD1] border border-[#D8CFC2] p-4 rounded-2xl space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-[#3DDC84]" />
                <span className="text-xs font-bold text-[#3A2E27]">
                  Fit recommendation for {activePet.name} ({activePet.breed})
                </span>
              </div>
              <button onClick={openFitFinder} className="text-[#FF6F3C] font-bold text-xs underline">
                Adjust Breed
              </button>
            </div>
            <p className="text-[11px] text-[#7A6F65]">
              Optimal Choice: <strong className="text-[#3A2E27]">Size {activePet.recommendedSize}</strong>. {product.fitTip}
            </p>
          </div>

          {/* Color Switcher */}
          <div>
            <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-2">
              Color: <span className="font-normal text-[#7A6F65]">{selectedColor || product.colors?.[0]?.name}</span>
            </label>
            <div className="flex items-center space-x-3">
              {product.colors?.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`w-8 h-8 rounded-full border transition-all ${
                    (selectedColor || product.colors[0].name) === c.name ? "ring-2 ring-[#FF6F3C] scale-110 shadow-sm" : "border-[#D8CFC2]"
                  }`}
                  style={{ backgroundColor: c.hex, borderColor: c.border }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-mono uppercase font-bold text-[#3A2E27]">
                Select Size
              </label>
              <button onClick={openFitFinder} className="text-xs font-mono text-[#FF6F3C] font-bold underline">
                Morphology Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes?.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition-all ${
                    (selectedSize || product.sizes[0]) === s
                      ? "bg-[#3A2E27] text-[#F4F0E9] border-[#3A2E27] shadow-md"
                      : "bg-[#E4DCD1] border-[#D8CFC2] text-[#7A6F65] hover:text-[#3A2E27] hover:bg-[#EDE5DB]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Dual Action Buttons: Add to Bag & Direct to Checkout */}
          <div className="pt-4 border-t border-[#D8CFC2] space-y-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 rounded-2xl border transition-all shadow-sm ${
                  isSaved ? "bg-[#7B4F6E] text-[#F4F0E9] border-[#7B4F6E]" : "bg-[#E4DCD1] border-[#D8CFC2] text-[#3A2E27] hover:bg-[#EDE5DB]"
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#3A2E27] hover:bg-[#4A3B32] text-[#F4F0E9] py-4 rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#FF6F3C]" />
                <span>Add to Bag</span>
              </button>
            </div>

            {/* High Impact Direct Checkout Button */}
            <button
              onClick={handleBuyNowDirectToCheckout}
              className="w-full bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] py-4 rounded-2xl font-bold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>Buy Now • Proceed to Checkout</span>
            </button>
          </div>

          {/* Accordions */}
          <div className="border-t border-[#D8CFC2] pt-6 space-y-3">
            <div className="border border-[#D8CFC2] rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenAccordion(openAccordion === "materials" ? "" : "materials")}
                className="w-full bg-[#E4DCD1] px-5 py-3.5 text-xs font-mono font-bold text-[#3A2E27] flex justify-between items-center"
              >
                <span>MATERIALS & SAFETY CERTIFICATIONS</span>
                {openAccordion === "materials" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === "materials" && (
                <div className="p-5 bg-[#F4F0E9] text-xs text-[#7A6F65] space-y-1.5 leading-relaxed">
                  {product.materials?.map((m, i) => (
                    <div key={i}>• {m}</div>
                  ))}
                </div>
              )}
            </div>

            <div className="border border-[#D8CFC2] rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenAccordion(openAccordion === "care" ? "" : "care")}
                className="w-full bg-[#E4DCD1] px-5 py-3.5 text-xs font-mono font-bold text-[#3A2E27] flex justify-between items-center"
              >
                <span>CARE & WASHING INSTRUCTIONS</span>
                {openAccordion === "care" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === "care" && (
                <div className="p-5 bg-[#F4F0E9] text-xs text-[#7A6F65] space-y-1.5 leading-relaxed">
                  {product.care?.map((c, i) => (
                    <div key={i}>• {c}</div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
