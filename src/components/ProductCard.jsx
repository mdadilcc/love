import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { Heart, ShoppingBag, Eye, Star, Sparkles } from "lucide-react";

export default function ProductCard({ product }) {
  const { navigateTo, addToCart, wishlist, toggleWishlist, activePet } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || "");
  const [isHovered, setIsHovered] = useState(false);

  const isSaved = wishlist.includes(product.id);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[#E4DCD1]/60 hover:bg-[#E4DCD1] border border-[#D8CFC2] rounded-3xl p-4 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
    >
      <div
        className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#EDE5DB] border border-[#D8CFC2] cursor-pointer"
        onClick={() => navigateTo("product", product.id)}
      >
        <img
          src={isHovered ? product.images.onPet : product.images.hero}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="bg-[#F4F0E9]/95 backdrop-blur-md border border-[#D8CFC2] text-[#3A2E27] text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              {product.badge}
            </span>
          )}
          {product.isNewDrop && (
            <span className="bg-[#FF6F3C] text-[#F4F0E9] text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              Fresh Drop
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm z-10 hover:scale-110 ${
            isSaved
              ? "bg-[#7B4F6E] text-[#F4F0E9]"
              : "bg-[#F4F0E9]/90 text-[#3A2E27] hover:bg-[#F4F0E9]"
          }`}
          aria-label="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
        </button>

        {/* Quick Actions Hover Bar */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateTo("product", product.id);
            }}
            className="flex-1 bg-[#F4F0E9] hover:bg-[#EDE5DB] text-[#3A2E27] py-3 rounded-xl text-xs font-bold shadow-md flex items-center justify-center space-x-1.5 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Product Details</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, { color: selectedColor, size: product.sizes[0] });
            }}
            className="bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] p-3 rounded-xl shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center"
            title="Quick Add to Bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#7A6F65] mb-1.5">
            <div className="flex items-center space-x-1 text-[#FF6F3C]">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-[#3A2E27]">{product.rating}</span>
              <span className="text-[#7A6F65]">({product.reviewCount})</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#7A6F65]">
              {product.petType === "both" ? "Dog + Cat" : product.petType}
            </span>
          </div>

          <h3
            onClick={() => navigateTo("product", product.id)}
            className="font-serif text-base sm:text-lg font-bold text-[#3A2E27] group-hover:text-[#FF6F3C] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-[#7A6F65] line-clamp-1 mt-0.5 font-medium">
            {product.subtitle}
          </p>
        </div>

        {activePet && (
          <div className="mt-3 bg-[#F4F0E9] border border-[#D8CFC2] px-3 py-1.5 rounded-xl text-[11px] font-mono flex items-center space-x-1.5 text-[#3A2E27] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#3DDC84]" />
            <span>Fits {activePet.name} ({activePet.recommendedSize})</span>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-[#D8CFC2] flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            {product.colors?.map((c) => (
              <button
                key={c.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(c.name);
                }}
                className={`w-4 h-4 rounded-full border transition-all ${
                  selectedColor === c.name ? "ring-2 ring-[#FF6F3C] scale-110 shadow-sm" : "border-[#D8CFC2]"
                }`}
                style={{ backgroundColor: c.hex, borderColor: c.border }}
                title={c.name}
              />
            ))}
          </div>

          <div className="text-right">
            {product.compareAtPrice && (
              <span className="text-xs text-[#7A6F65] line-through mr-1.5 font-mono">
                $${product.compareAtPrice}
              </span>
            )}
            <span className="font-mono text-base font-extrabold text-[#3A2E27]">
              $${product.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
