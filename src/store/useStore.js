import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS } from "../data/products";

export const useStore = create(
  persist(
    (set, get) => ({
      // Page Navigation State
      currentPage: "home", // "home" | "shop" | "product" | "cart" | "checkout" | "thankyou"
      selectedProductId: "pw-apparel-01",
      lastOrder: null,

      navigateTo: (page, param = null) => {
        if (page === "product" && param) {
          set({ selectedProductId: param, currentPage: "product" });
        } else {
          set({ currentPage: page });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      },

      // Cart State
      cart: [
        {
          product: PRODUCTS[0],
          variant: { color: "Cloud Ivory & Espresso", size: "M-Wide" },
          quantity: 1,
          customText: "",
          id: "pw-apparel-01-M-Wide-Cloud Ivory & Espresso"
        },
        {
          product: PRODUCTS[1],
          variant: { color: "Espresso Matte", size: "M" },
          quantity: 1,
          customText: "",
          id: "pw-walk-01-M-Espresso Matte"
        }
      ],
      isCartOpen: false,
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      addToCart: (product, variant = {}, quantity = 1, customText = "") => {
        const selectedColor = variant.color || product.colors?.[0]?.name || "Default";
        const selectedSize = variant.size || product.sizes?.[0] || "Standard";
        const itemKey = `${product.id}-${selectedSize}-${selectedColor}-${customText}`;

        const existingIndex = get().cart.findIndex((item) => item.id === itemKey);
        if (existingIndex > -1) {
          const updated = [...get().cart];
          updated[existingIndex].quantity += quantity;
          set({ cart: updated, isCartOpen: true });
        } else {
          set((state) => ({
            cart: [
              ...state.cart,
              {
                id: itemKey,
                product,
                variant: { color: selectedColor, size: selectedSize },
                quantity,
                customText
              }
            ],
            isCartOpen: true
          }));
        }
        get().addToast(`Added ${product.name} to bag!`, "success");
      },

      removeFromCart: (itemId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== itemId)
        }));
        get().addToast("Item removed from bag", "info");
      },

      updateCartQuantity: (itemId, delta) => {
        const updated = get().cart.map((item) => {
          if (item.id === itemId) {
            const newQty = Math.max(1, item.quantity + delta);
            return { ...item, quantity: newQty };
          }
          return item;
        });
        set({ cart: updated });
      },

      clearCart: () => set({ cart: [] }),

      // Wishlist State
      wishlist: ["pw-walk-01", "pw-drops-01"],
      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        if (exists) {
          set((state) => ({
            wishlist: state.wishlist.filter((id) => id !== productId)
          }));
          get().addToast("Removed from wishlist", "info");
        } else {
          set((state) => ({
            wishlist: [...state.wishlist, productId]
          }));
          get().addToast("Saved to wishlist!", "success");
        }
      },

      // Active Pet Profile for Fit Recommendations
      activePet: {
        name: "Miso",
        type: "dog",
        breed: "French Bulldog",
        weightLbs: 24,
        recommendedSize: "M-Wide"
      },
      setActivePet: (petData) => {
        set({ activePet: petData });
        get().addToast(`Fit Profile updated for ${petData.name} (${petData.breed})!`, "success");
      },

      // Fit Finder Modal State
      isFitFinderOpen: false,
      openFitFinder: () => set({ isFitFinderOpen: true }),
      closeFitFinder: () => set({ isFitFinderOpen: false }),

      // Filter State
      activeCategory: "all",
      setActiveCategory: (cat) => set({ activeCategory: cat }),
      activePetFilter: "all", // "all" | "dog" | "cat"
      setActivePetFilter: (pet) => set({ activePetFilter: pet }),
      searchQuery: "",
      setSearchQuery: (q) => set({ searchQuery: q }),

      // Toast Notifications
      toasts: [],
      addToast: (message, type = "success") => {
        const id = Date.now();
        set((state) => ({
          toasts: [...state.toasts, { id, message, type }]
        }));
        setTimeout(() => {
          set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id)
          }));
        }, 3500);
      },
      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id)
        }));
      },

      // Checkout Process
      completeOrder: (orderPayload) => {
        set({
          lastOrder: orderPayload,
          cart: [],
          currentPage: "thankyou"
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }),
    {
      name: "pawhaus-commerce-storage-v2",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        activePet: state.activePet,
        lastOrder: state.lastOrder
      })
    }
  )
);
