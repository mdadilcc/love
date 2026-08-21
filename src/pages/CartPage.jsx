import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, navigateTo, addToast } = useStore();
  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigateTo("shop")}
        className="flex items-center space-x-2 text-xs font-mono text-[#7A6F65] hover:text-[#3A2E27] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Shopping</span>
      </button>

      <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3A2E27] tracking-tight mb-8">
        Your Shopping Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-24 bg-[#E4DCD1]/50 rounded-3xl border border-dashed border-[#D8CFC2]">
          <ShoppingBag className="w-16 h-16 mx-auto text-[#D8CFC2] mb-4" />
          <h3 className="font-serif text-2xl font-bold text-[#3A2E27]">Your bag is empty</h3>
          <p className="text-sm text-[#7A6F65] mt-2">Explore our Drop 01 capsule and bespoke 3D tag atelier.</p>
          <button
            onClick={() => navigateTo("shop")}
            className="mt-6 bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] px-8 py-4 rounded-full text-xs font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all"
          >
            Explore Curations
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Free Shipping Meter */}
            <div className="bg-[#E4DCD1] p-5 rounded-2xl border border-[#D8CFC2] text-xs font-mono shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-[#3A2E27]">
                  {remainingForFreeShipping === 0
                    ? "🎉 CONGRATULATIONS! YOU UNLOCKED FREE WORLDWIDE SHIPPING"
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

            {/* Cart Items */}
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#E4DCD1] border border-[#D8CFC2] rounded-3xl p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between shadow-sm"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.product.images.hero}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover rounded-2xl border border-[#D8CFC2] flex-shrink-0"
                    />
                    <div>
                      <h3 className="font-serif font-bold text-base text-[#3A2E27]">
                        {item.product.name}
                      </h3>
                      <p className="text-xs font-mono text-[#7A6F65] mt-0.5">
                        Color: {item.variant.color} • Size: {item.variant.size}
                      </p>
                      {item.customText && (
                        <span className="inline-block text-[11px] font-mono text-[#FF6F3C] bg-[#F4F0E9] px-3 py-1 rounded-md border border-[#D8CFC2] mt-1.5 font-bold">
                          {item.customText}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-8 pt-4 sm:pt-0 border-t sm:border-t-0 border-[#D8CFC2]">
                    <div className="flex items-center space-x-2 bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-3 py-1.5 shadow-inner">
                      <button onClick={() => updateCartQuantity(item.id, -1)} className="text-[#7A6F65] hover:text-[#3A2E27] p-0.5">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-mono font-bold text-[#3A2E27] px-2">
                        {item.quantity}
                      </span>
                      <button onClick={() => updateCartQuantity(item.id, 1)} className="text-[#7A6F65] hover:text-[#3A2E27] p-0.5">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-lg font-extrabold text-[#3A2E27]">
                      $${(item.product.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[#7A6F65] hover:text-[#FF6F3C] p-2 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="lg:col-span-4 bg-[#E4DCD1] border-2 border-[#D8CFC2] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="font-serif text-2xl font-extrabold text-[#3A2E27]">Order Summary</h3>

            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (PAWHAUS2026)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-[#F4F0E9] border border-[#D8CFC2] text-xs font-mono px-3.5 py-3 rounded-xl text-[#3A2E27] font-semibold focus:outline-none uppercase"
              />
              <button
                type="submit"
                className="bg-[#3A2E27] hover:bg-[#4A3B32] text-[#F4F0E9] text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-all"
              >
                Apply
              </button>
            </form>

            <div className="space-y-3 text-xs font-mono border-t border-[#D8CFC2] pt-4">
              <div className="flex justify-between text-[#7A6F65]">
                <span>Subtotal</span>
                <span>$${rawSubtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-[#3DDC84] font-bold bg-[#3A2E27] p-2 rounded-lg">
                  <span>15% Drop Discount</span>
                  <span>-$${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#7A6F65]">
                <span>Shipping</span>
                <span>{subtotal >= 65 ? "FREE" : "$8.00"}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#3A2E27] pt-2 border-t border-[#D8CFC2]">
                <span>Total</span>
                <span>$${(subtotal + (subtotal >= 65 ? 0 : 8)).toFixed(2)} USD</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo("checkout")}
              className="w-full bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] py-4 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center space-x-2 text-[10px] font-mono text-[#7A6F65]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3DDC84]" />
              <span>30-Day Free Exchanges • 256-Bit SSL Encrypted</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
