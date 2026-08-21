import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { ShoppingBag, Heart, Sparkles, Search, X, Box, Compass, Sparkle, ChevronRight } from "lucide-react";

export default function Navbar() {
  const {
    cart,
    wishlist,
    openCart,
    openFitFinder,
    activePet,
    currentPage,
    navigateTo,
    searchQuery,
    setSearchQuery,
    activePetFilter,
    setActivePetFilter
  } = useStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#F4F0E9]/95 backdrop-blur-xl border-b border-[#D8CFC2] transition-all duration-300 shadow-sm">
      {/* Editorial Announcement Bar */}
      <div className="bg-[#3A2E27] text-[#F4F0E9] text-[11px] font-mono py-2 px-4 overflow-hidden border-b border-[#4A3B32]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#FF6F3C] text-[#F4F0E9] tracking-wider uppercase">
              Drop 01 Live
            </span>
            <span className="font-medium tracking-wide">The Avant-Garde Velvet Hound Capsule Edition</span>
          </div>
          <div className="flex items-center space-x-4 text-[11px] text-[#E4DCD1]">
            <span className="hidden sm:inline">✨ Free Worldwide Delivery over $65</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">30-Day Free Pet Fit Exchanges</span>
          </div>
        </div>
      </div>

      {/* Main High-Fashion Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Navigation Menu & Species Pills */}
        <div className="flex items-center space-x-3">
          <nav className="flex items-center space-x-1.5 bg-[#E4DCD1]/80 p-1.5 rounded-full border border-[#D8CFC2] shadow-inner">
            <button
              onClick={() => navigateTo("home")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                currentPage === "home"
                  ? "bg-[#3A2E27] text-[#F4F0E9] shadow-md scale-105"
                  : "text-[#7A6F65] hover:text-[#3A2E27] hover:bg-[#EDE5DB]"
              }`}
            >
              Atelier
            </button>
            <button
              onClick={() => navigateTo("shop")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                currentPage === "shop"
                  ? "bg-[#3A2E27] text-[#F4F0E9] shadow-md scale-105"
                  : "text-[#7A6F65] hover:text-[#3A2E27] hover:bg-[#EDE5DB]"
              }`}
            >
              Collection
            </button>
            <button
              onClick={() => {
                if (currentPage !== "home") {
                  navigateTo("home");
                  setTimeout(() => {
                    const el = document.getElementById("tag-studio-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                } else {
                  const el = document.getElementById("tag-studio-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="hidden lg:flex items-center space-x-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-[#FF6F3C] hover:bg-[#EDE5DB] transition-all"
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Studio</span>
            </button>
          </nav>
        </div>

        {/* Center: Brand Logo */}
        <div
          className="text-center cursor-pointer group"
          onClick={() => navigateTo("home")}
        >
          <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#3A2E27] group-hover:text-[#FF6F3C] transition-colors">
            PAWHAUS
          </span>
          <span className="block text-[9px] uppercase tracking-[0.3em] font-mono text-[#7A6F65] -mt-1 font-semibold">
            Haute Pet Atelier • Paris
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          {/* Active Pet Fit Profile Pill */}
          <button
            onClick={openFitFinder}
            className="hidden md:flex items-center space-x-2 bg-[#E4DCD1] hover:bg-[#EDE5DB] border border-[#D8CFC2] px-4 py-2 rounded-full text-xs font-bold text-[#3A2E27] transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0"
            title="Configure Pet Sizing Profile"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF6F3C]" />
            <span>🐾 {activePet.name}</span>
            <span className="text-[11px] font-mono text-[#7A6F65] bg-[#F4F0E9] px-2 py-0.5 rounded-full border border-[#D8CFC2]">
              {activePet.recommendedSize}
            </span>
          </button>

          {/* Search Trigger */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2.5 rounded-full bg-[#E4DCD1]/60 hover:bg-[#E4DCD1] text-[#3A2E27] border border-[#D8CFC2] transition-all"
            aria-label="Search catalog"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Wishlist Indicator */}
          <button
            onClick={() => useStore.getState().addToast(`Saved favorites: ${wishlist.length} items`, "info")}
            className="relative p-2.5 rounded-full bg-[#E4DCD1]/60 hover:bg-[#E4DCD1] text-[#3A2E27] border border-[#D8CFC2] transition-all"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#7B4F6E] text-[#F4F0E9] text-[9px] font-mono font-bold rounded-full flex items-center justify-center shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Shopping Bag Trigger Button */}
          <button
            onClick={openCart}
            className="flex items-center space-x-2.5 bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline font-mono">Bag</span>
            <span className="bg-[#3A2E27] text-[#F4F0E9] text-[11px] font-mono font-bold px-2 py-0.5 rounded-full">
              {cartItemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expanded Search Bar with Glassmorphism */}
      {isSearchOpen && (
        <div className="bg-[#E4DCD1] border-t border-[#D8CFC2] px-4 py-3.5 animate-fadeIn">
          <div className="max-w-3xl mx-auto flex items-center space-x-3 bg-[#F4F0E9] border border-[#D8CFC2] rounded-2xl px-4 py-2 shadow-inner">
            <Search className="w-4 h-4 text-[#7A6F65]" />
            <input
              type="text"
              placeholder="Search apparel, biothane harnesses, bouclé beds, 3D engraved tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none text-[#3A2E27] placeholder:text-[#7A6F65] text-xs sm:text-sm font-medium focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-[#7A6F65] hover:text-[#3A2E27] text-xs font-mono">
                Clear
              </button>
            )}
            <button onClick={() => setIsSearchOpen(false)} className="text-[#7A6F65] hover:text-[#3A2E27]">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
