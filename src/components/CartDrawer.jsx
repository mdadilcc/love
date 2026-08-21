import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, ExternalLink, Check } from "lucide-react";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateCartQuantity,
    navigateTo,
    addToast
  } = useStore();

  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeCart();
    };
    if (isCartOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = rawSubtotal * appliedDiscount;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);

  const freeShippingThreshold = 65;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === "PAWHAUS2026" || promoCode.toUpperCase() === "DROPOFF15") {
      setAppliedDiscount(0.15);
      addToast("Promo code applied: 15% Off!", "success");
    } else {
      addToast("Invalid code. Try: PAWHAUS2026", "info");
    }
  };

  const handleProceedToCheckout = () => {
    closeCart();
    navigateTo("checkout");
  };

  const handleViewFullCart = () => {
    closeCart();
    navigateTo("cart");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Dark Translucent Backdrop */}
      <div
        className="absolute inset-0 bg-[#3A2E27]/75 backdrop-blur-md transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Solid Opaque Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#F4F0E9] border-l-2 border-[#D8CFC2] shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out translate-x-0 relative z-10">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#D8CFC2] flex items-center justify-between bg-[#E4DCD1]">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#FF6F3C] text-[#F4F0E9] rounded-xl shadow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-extrabold text-[#3A2E27]">Your Shopping Bag</h2>
                <span className="text-[11px] font-mono text-[#7A6F65]">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)} items selected
                </span>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2.5 rounded-full bg-[#F4F0E9] hover:bg-[#EDE5DB] border border-[#D8CFC2] text-[#3A2E27] transition-all shadow-sm"
              aria-label="Close Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-[#E4DCD1] px-5 py-4 border-b border-[#D8CFC2] text-xs font-mono">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-bold text-[#3A2E27]">
                {remainingForFreeShipping === 0
                  ? "🎉 UNLOCKED: FREE WORLDWIDE SHIPPING!"
                  : `Add $${remainingForFreeShipping.toFixed(2)} more for Free Shipping`}
              </span>
            </div>
            <div className="w-full bg-[#F4F0E9] h-2.5 rounded-full overflow-hidden border border-[#D8CFC2]">
              <div
                className="bg-[#FF6F3C] h-full transition-all duration-500 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-[#F4F0E9]">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-[#7A6F65]">
                <ShoppingBag className="w-16 h-16 mx-auto text-[#D8CFC2] mb-3" />
                <p className="font-serif text-xl font-bold text-[#3A2E27]">Your bag is empty</p>
                <p className="text-xs mt-1">Discover handcrafted statement fits in Drop 01</p>
                <button
                  onClick={() => {
                    closeCart();
                    navigateTo("shop");
                  }}
                  className="mt-6 bg-[#3A2E27] hover:bg-[#4A3B32] text-[#F4F0E9] px-7 py-3 rounded-full text-xs font-bold shadow-md transition-all"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#E4DCD1] border border-[#D8CFC2] rounded-2xl p-4 flex gap-3.5 shadow-sm"
                >
                  <img
                    src={item.product.images.hero}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded-xl border border-[#D8CFC2] flex-shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-sm text-[#3A2E27] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#7A6F65] hover:text-[#FF6F3C] p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-[11px] font-mono text-[#7A6F65] mt-1">
                        <span className="font-medium">{item.variant.color}</span> • <span className="font-bold">{item.variant.size}</span>
                      </div>

                      {item.customText && (
                        <div className="text-[10px] font-mono text-[#FF6F3C] mt-1.5 bg-[#F4F0E9] px-2.5 py-1 rounded-md border border-[#D8CFC2] inline-block font-bold">
                          {item.customText}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-[#D8CFC2]">
                      <div className="flex items-center space-x-2 bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-2.5 py-1">
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="text-[#7A6F65] hover:text-[#3A2E27] p-0.5"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-mono font-bold text-[#3A2E27] px-2">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="text-[#7A6F65] hover:text-[#3A2E27] p-0.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm sm:text-base font-extrabold text-[#3A2E27]">
                        $${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Actions */}
          {cart.length > 0 && (
            <div className="p-5 sm:p-6 border-t-2 border-[#D8CFC2] bg-[#E4DCD1] space-y-4">
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (PAWHAUS2026)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-[#F4F0E9] border border-[#D8CFC2] text-xs font-mono px-3.5 py-2.5 rounded-xl text-[#3A2E27] font-semibold focus:outline-none uppercase"
                />
                <button
                  type="submit"
                  className="bg-[#3A2E27] hover:bg-[#4A3B32] text-[#F4F0E9] text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all"
                >
                  Apply
                </button>
              </form>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-xs font-mono text-[#3DDC84] bg-[#3A2E27] px-3 py-1.5 rounded-lg">
                  <span>15% Drop Discount Applied:</span>
                  <span className="font-bold">-$${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between items-baseline pt-2 border-t border-[#D8CFC2]">
                <span className="text-xs font-mono text-[#7A6F65] uppercase font-bold">Estimated Subtotal</span>
                <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#3A2E27]">
                  $${subtotal.toFixed(2)} USD
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] py-4 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleViewFullCart}
                  className="w-full bg-[#F4F0E9] hover:bg-[#EDE5DB] border border-[#D8CFC2] text-[#3A2E27] py-3 rounded-full font-bold text-xs transition-all shadow-sm flex items-center justify-center space-x-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Full Bag & Shipping Details</span>
                </button>
              </div>

              <div className="flex items-center justify-center space-x-2 text-[10px] font-mono text-[#7A6F65]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3DDC84]" />
                <span>256-Bit SSL Encrypted Express Checkout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
