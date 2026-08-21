import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { ShieldCheck, ArrowLeft, Lock, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const { cart, navigateTo, completeOrder, activePet } = useStore();

  const [email, setEmail] = useState("chloe.miso@atelier.com");
  const [firstName, setFirstName] = useState("Chloe");
  const [lastName, setLastName] = useState("Vance");
  const [address, setAddress] = useState("742 Evergreen Terrace");
  const [city, setCity] = useState("Brooklyn");
  const [zip, setZip] = useState("11201");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("888");

  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = rawSubtotal >= 65 ? 0 : 8;
  const total = rawSubtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderPayload = {
      orderId: "PW-" + Math.floor(100000 + Math.random() * 900000),
      items: cart,
      subtotal: rawSubtotal,
      shipping,
      total,
      customer: { email, firstName, lastName, address, city, zip, petName: activePet.name },
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    };
    completeOrder(orderPayload);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigateTo("cart")}
        className="flex items-center space-x-2 text-xs font-mono text-[#7A6F65] hover:text-[#3A2E27] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Cart</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3A2E27] tracking-tight">
              Express Checkout
            </h1>
            <p className="text-xs text-[#7A6F65] mt-1 font-medium">Complete your order with encrypted SSL protection.</p>
          </div>

          <div className="bg-[#E4DCD1] p-4 rounded-2xl border border-[#D8CFC2] flex gap-3 shadow-sm">
            <button
              type="button"
              className="flex-1 bg-[#3A2E27] text-[#F4F0E9] py-3.5 rounded-xl text-xs font-mono font-bold hover:bg-[#4A3B32] transition-all text-center shadow-sm"
            >
               Pay with Apple Pay
            </button>
            <button
              type="button"
              className="flex-1 bg-[#F4F0E9] border border-[#D8CFC2] text-[#3A2E27] py-3.5 rounded-xl text-xs font-mono font-bold hover:bg-[#EDE5DB] transition-all text-center shadow-sm"
            >
              G Pay / Shop Pay
            </button>
          </div>

          <div className="bg-[#E4DCD1] border border-[#D8CFC2] rounded-3xl p-6 space-y-4 shadow-sm">
            <h3 className="font-serif font-bold text-lg text-[#3A2E27]">1. Companion Parent Details</h3>
            <div>
              <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs text-[#3A2E27] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">First Name</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs text-[#3A2E27] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">Last Name</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs text-[#3A2E27] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#E4DCD1] border border-[#D8CFC2] rounded-3xl p-6 space-y-4 shadow-sm">
            <h3 className="font-serif font-bold text-lg text-[#3A2E27]">2. Delivery Address</h3>
            <div>
              <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">Street Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs text-[#3A2E27] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs text-[#3A2E27] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">Postal Code</label>
                <input
                  type="text"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs text-[#3A2E27] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#E4DCD1] border border-[#D8CFC2] rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg text-[#3A2E27]">3. Payment Information</h3>
              <div className="flex items-center space-x-1 text-xs text-[#3DDC84] font-mono font-bold">
                <Lock className="w-3.5 h-3.5" />
                <span>SSL Encrypted</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">Card Number</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs font-mono text-[#3A2E27] font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
                <CreditCard className="w-4 h-4 text-[#7A6F65] absolute right-3.5 top-3.5" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">Expiration</label>
                <input
                  type="text"
                  required
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs font-mono text-[#3A2E27] font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase font-bold text-[#3A2E27] mb-1">CVC / CVV</label>
                <input
                  type="text"
                  required
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="w-full bg-[#F4F0E9] border border-[#D8CFC2] rounded-xl px-4 py-3 text-xs font-mono text-[#3A2E27] font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6F3C]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF6F3C] hover:bg-[#E85A27] text-[#F4F0E9] py-4 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
          >
            <Lock className="w-4 h-4" />
            <span>Place Order • $${total.toFixed(2)} USD</span>
          </button>
        </form>

        {/* Right Summary Sidebar */}
        <div className="lg:col-span-5 bg-[#E4DCD1] border-2 border-[#D8CFC2] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="font-serif text-2xl font-extrabold text-[#3A2E27]">Order Review</h3>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 pb-3 border-b border-[#D8CFC2]">
                <img
                  src={item.product.images.hero}
                  alt=""
                  className="w-14 h-16 object-cover rounded-xl border border-[#D8CFC2]"
                />
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-xs text-[#3A2E27] line-clamp-1">{item.product.name}</h4>
                  <p className="text-[11px] font-mono text-[#7A6F65]">Qty: {item.quantity} • {item.variant.size}</p>
                </div>
                <span className="font-mono text-xs font-extrabold text-[#3A2E27]">
                  $${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 text-xs font-mono border-t border-[#D8CFC2] pt-4">
            <div className="flex justify-between text-[#7A6F65]">
              <span>Subtotal</span>
              <span>$${rawSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#7A6F65]">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : "$8.00"}</span>
            </div>
            <div className="flex justify-between text-lg font-extrabold text-[#3A2E27] pt-2 border-t border-[#D8CFC2]">
              <span>Total</span>
              <span>$${total.toFixed(2)} USD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
