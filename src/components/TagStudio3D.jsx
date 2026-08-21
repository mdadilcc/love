import React, { useState, useRef, useEffect } from "react";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import { Sparkles, ShoppingBag, RotateCw } from "lucide-react";

export default function TagStudio3D() {
  const { addToCart, activePet } = useStore();
  const [petName, setPetName] = useState(activePet?.name || "MISO");
  const [phoneNum, setPhoneNum] = useState("555-0199");
  const [tagShape, setTagShape] = useState("hexagon");
  const [metalFinish, setMetalFinish] = useState("brass");
  const [rotationAngle, setRotationAngle] = useState(0);
  const canvasRef = useRef(null);

  const tagProduct = PRODUCTS.find((p) => p.id === "pw-drops-01") || PRODUCTS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.save();
    ctx.translate(cx, cy);
    const rad = (rotationAngle * Math.PI) / 180;
    ctx.scale(Math.cos(rad), 1);

    ctx.beginPath();
    ctx.ellipse(0, 75, 70, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(58, 46, 39, 0.12)";
    ctx.fill();

    let metalGrad = ctx.createLinearGradient(-60, -60, 60, 60);
    if (metalFinish === "brass") {
      metalGrad.addColorStop(0, "#F7E08B");
      metalGrad.addColorStop(0.3, "#D4AF37");
      metalGrad.addColorStop(0.7, "#AA820A");
      metalGrad.addColorStop(1, "#F3D36B");
    } else if (metalFinish === "silver") {
      metalGrad.addColorStop(0, "#F0F0F0");
      metalGrad.addColorStop(0.4, "#C0C0C0");
      metalGrad.addColorStop(0.8, "#8A8A8A");
      metalGrad.addColorStop(1, "#E5E5E5");
    } else {
      metalGrad.addColorStop(0, "#4A3B32");
      metalGrad.addColorStop(0.5, "#3A2E27");
      metalGrad.addColorStop(1, "#281F1A");
    }

    ctx.beginPath();
    if (tagShape === "hexagon") {
      const r = 68;
      for (let i = 0; i < 6; i++) {
        const a = (i * 60 * Math.PI) / 180;
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    } else if (tagShape === "bone") {
      ctx.roundRect(-65, -35, 130, 70, [24]);
    } else if (tagShape === "arch") {
      ctx.roundRect(-55, -65, 110, 130, [55, 55, 16, 16]);
    } else {
      ctx.arc(0, 0, 65, 0, Math.PI * 2);
    }

    ctx.fillStyle = metalGrad;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = metalFinish === "espresso" ? "#5A483D" : "#FFF5D1";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -45, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#F4F0E9";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#3A2E27";
    ctx.stroke();

    ctx.fillStyle = metalFinish === "espresso" ? "#E4DCD1" : "#3A2E27";
    ctx.font = "bold 18px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(petName.toUpperCase() || "NAME", 0, -2);

    ctx.font = "bold 11px monospace";
    ctx.fillStyle = metalFinish === "espresso" ? "#D8CFC2" : "#5A483D";
    ctx.fillText(phoneNum || "PHONE", 0, 20);

    ctx.restore();
  }, [petName, phoneNum, tagShape, metalFinish, rotationAngle]);

  const handleAddToCart = () => {
    addToCart(
      tagProduct,
      {
        color: metalFinish === "brass" ? "Gold Brass" : metalFinish === "silver" ? "Brushed Silver" : "Espresso Matte",
        size: "Medium (28mm)"
      },
      1,
      `Engraving: ${petName} | ${phoneNum} | Shape: ${tagShape}`
    );
  };

  return (
    <section id="tag-studio-section" className="bg-canvas-surface border-y border-line-hairline py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-canvas-base border border-line-hairline px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-accent-primary mb-4 shadow-warm-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Studio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-ink-primary tracking-tight">
            Custom Sculptural ID Tag Engraving
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Preview deep fiber-laser engraving live on aircraft-grade solid brass or surgical steel before crafting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-canvas-base rounded-3xl border border-line-hairline p-6 sm:p-10 shadow-warm-xl">
          <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 bg-canvas-surface rounded-2xl border border-line-hairline relative">
            <canvas ref={canvasRef} width={320} height={280} className="w-full max-w-[320px] h-[280px]" />

            <div className="mt-4 w-full max-w-xs flex items-center space-x-3 text-xs font-mono text-ink-muted">
              <RotateCw className="w-4 h-4 text-accent-primary" />
              <span>Rotate 3D Preview:</span>
              <input
                type="range"
                min="-60"
                max="60"
                value={rotationAngle}
                onChange={(e) => setRotationAngle(Number(e.target.value))}
                className="w-full accent-accent-primary cursor-pointer"
              />
            </div>

            <div className="absolute top-4 left-4 text-[10px] font-mono text-ink-muted uppercase">
              • 3D Canvas Renderer (60 FPS)
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-1.5">
                  Pet Name (Max 10 Chars)
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="w-full bg-canvas-surface border border-line-hairline rounded-xl px-4 py-2.5 text-sm font-serif font-bold text-ink-primary focus:ring-1 focus:ring-accent-primary focus:outline-none"
                  placeholder="e.g. MISO"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-1.5">
                  Emergency Phone
                </label>
                <input
                  type="text"
                  maxLength={14}
                  value={phoneNum}
                  onChange={(e) => setPhoneNum(e.target.value)}
                  className="w-full bg-canvas-surface border border-line-hairline rounded-xl px-4 py-2.5 text-sm font-mono text-ink-primary focus:ring-1 focus:ring-accent-primary focus:outline-none"
                  placeholder="e.g. 555-0199"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-2">
                Sculptural Silhouette
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "hexagon", label: "Hexagon" },
                  { id: "bone", label: "Curved Bone" },
                  { id: "arch", label: "Modern Arch" },
                  { id: "circle", label: "Classic Orb" }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setTagShape(s.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      tagShape === s.id
                        ? "bg-ink-primary text-canvas-base border-ink-primary shadow-warm-sm"
                        : "bg-canvas-surface border-line-hairline text-ink-muted hover:text-ink-primary"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-2">
                Solid Metal Material
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "brass", label: "Gold Brass", hex: "#D4AF37" },
                  { id: "silver", label: "Brushed Steel", hex: "#C0C0C0" },
                  { id: "espresso", label: "Espresso PVD", hex: "#3A2E27" }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMetalFinish(m.id)}
                    className={`flex items-center space-x-2 p-2.5 rounded-xl border transition-all ${
                      metalFinish === m.id
                        ? "border-accent-primary bg-canvas-surface shadow-warm-sm"
                        : "border-line-hairline bg-canvas-surface/50"
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full border border-line-hairline flex-shrink-0" style={{ backgroundColor: m.hex }} />
                    <span className="text-xs font-semibold text-ink-primary truncate">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-line-hairline flex items-center justify-between">
              <div>
                <span className="block text-xs font-mono text-ink-muted">Custom Laser Engraving Included</span>
                <span className="font-mono text-2xl font-extrabold text-ink-primary">${tagProduct.price} USD</span>
              </div>

              <button
                onClick={handleAddToCart}
                className="bg-accent-primary hover:bg-accent-hover text-canvas-base px-8 py-3.5 rounded-full font-semibold text-sm transition-all shadow-warm-md flex items-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Engraved Tag to Bag</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
