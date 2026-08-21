import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { useStore } from "../store/useStore";
import { PRODUCTS } from "../data/products";
import { Sparkles, ShoppingBag, RotateCw, Layers } from "lucide-react";

export default function ThreeTagStudio() {
  const { addToCart, activePet, navigateTo } = useStore();
  const [petName, setPetName] = useState(activePet?.name || "MISO");
  const [phoneNum, setPhoneNum] = useState("555-0199");
  const [tagShape, setTagShape] = useState("hexagon");
  const [metalFinish, setMetalFinish] = useState("brass");
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [isWireframe, setIsWireframe] = useState(false);

  const containerRef = useRef(null);
  const tagMeshRef = useRef(null);
  const rendererRef = useRef(null);
  const isDraggingRef = useRef(false);
  const prevMousePosRef = useRef({ x: 0, y: 0 });

  const tagProduct = PRODUCTS.find((p) => p.id === "pw-drops-01") || PRODUCTS[0];

  const createEngravingTexture = (name, phone, finish) => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = finish === "espresso" ? "#3A2E27" : finish === "silver" ? "#C0C0C0" : "#D4AF37";
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = finish === "espresso" ? "#E4DCD1" : "#2E241E";
    ctx.font = "bold 54px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText((name || "MISO").toUpperCase(), 256, 230);

    ctx.font = "bold 32px monospace";
    ctx.fillStyle = finish === "espresso" ? "#D8CFC2" : "#4A3B32";
    ctx.fillText(phone || "555-0000", 256, 310);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const light1 = new THREE.DirectionalLight(0xfff5d1, 3.0);
    light1.position.set(5, 8, 7);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0xff6f3c, 2.0);
    light2.position.set(-6, -4, -4);
    scene.add(light2);

    // Build Shape
    const shape = new THREE.Shape();
    if (tagShape === "hexagon") {
      const r = 2.4;
      for (let i = 0; i < 6; i++) {
        const a = (i * 60 * Math.PI) / 180;
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
      shape.closePath();
    } else if (tagShape === "bone") {
      shape.moveTo(-2.2, -1.2);
      shape.lineTo(2.2, -1.2);
      shape.quadraticCurveTo(2.8, -0.6, 2.2, 0);
      shape.quadraticCurveTo(2.8, 0.6, 2.2, 1.2);
      shape.lineTo(-2.2, 1.2);
      shape.quadraticCurveTo(-2.8, 0.6, -2.2, 0);
      shape.quadraticCurveTo(-2.8, -0.6, -2.2, -1.2);
    } else if (tagShape === "arch") {
      shape.moveTo(-1.8, -2.2);
      shape.lineTo(1.8, -2.2);
      shape.lineTo(1.8, 0.8);
      shape.absarc(0, 0.8, 1.8, 0, Math.PI, false);
      shape.lineTo(-1.8, -2.2);
    } else {
      shape.absarc(0, 0, 2.2, 0, Math.PI * 2, false);
    }

    const extrudeSettings = {
      steps: 2,
      depth: 0.35,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 5
    };
    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();

    const texture = createEngravingTexture(petName, phoneNum, metalFinish);
    let metalColor = 0xd4af37;
    let roughness = 0.15;
    let metalness = 0.95;

    if (metalFinish === "silver") {
      metalColor = 0xc8c8c8;
      roughness = 0.18;
      metalness = 0.9;
    } else if (metalFinish === "espresso") {
      metalColor = 0x3a2e27;
      roughness = 0.35;
      metalness = 0.7;
    }

    const material = new THREE.MeshStandardMaterial({
      color: metalColor,
      metalness: metalness,
      roughness: roughness,
      map: texture,
      wireframe: isWireframe
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    tagMeshRef.current = mesh;

    const onMouseDown = (e) => {
      isDraggingRef.current = true;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDraggingRef.current || !tagMeshRef.current) return;
      const deltaX = e.clientX - prevMousePosRef.current.x;
      const deltaY = e.clientY - prevMousePosRef.current.y;
      tagMeshRef.current.rotation.y += deltaX * 0.01;
      tagMeshRef.current.rotation.x += deltaY * 0.01;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    let animationId;
    const animate = () => {
      if (isAutoRotate && tagMeshRef.current && !isDraggingRef.current) {
        tagMeshRef.current.rotation.y += 0.008;
      }
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      dom.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      if (container && dom) {
        container.removeChild(dom);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [petName, phoneNum, tagShape, metalFinish, isAutoRotate, isWireframe]);

  const handleAddToCart = () => {
    addToCart(
      tagProduct,
      {
        color: metalFinish === "brass" ? "Gold Brass" : metalFinish === "silver" ? "Brushed Silver" : "Espresso Matte",
        size: "Medium (28mm)"
      },
      1,
      `3D Engraving: ${(petName || "MISO").toUpperCase()} • ${phoneNum} • ${tagShape}`
    );
  };

  return (
    <section id="tag-studio-section" className="bg-canvas-surface border-y border-line-hairline py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-canvas-base border border-line-hairline px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-accent-primary mb-4 shadow-warm-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>WebGL 3D Interactive Atelier</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-ink-primary tracking-tight">
            Custom 3D Sculptural ID Tag Engraving
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Drag to orbit in 360 degrees. Preview solid brass and steel reflections with high-depth laser text engraving crafted for your companion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-canvas-base rounded-3xl border border-line-hairline p-6 sm:p-10 shadow-warm-xl">
          <div className="lg:col-span-6 flex flex-col items-center justify-center p-4 bg-gradient-to-b from-canvas-surface to-canvas-card rounded-2xl border border-line-hairline relative select-none">
            <div
              ref={containerRef}
              className="w-full aspect-square max-w-[380px] cursor-grab active:cursor-grabbing"
            />

            <div className="mt-4 flex items-center justify-between w-full max-w-xs text-xs font-mono text-ink-muted pt-3 border-t border-line-hairline">
              <button
                onClick={() => setIsAutoRotate(!isAutoRotate)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                  isAutoRotate ? "bg-accent-primary text-canvas-base border-accent-primary" : "bg-canvas-base border-line-hairline text-ink-primary"
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${isAutoRotate ? "animate-spin" : ""}`} />
                <span>{isAutoRotate ? "Auto Spin" : "Paused"}</span>
              </button>

              <button
                onClick={() => setIsWireframe(!isWireframe)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                  isWireframe ? "bg-accent-tertiary text-canvas-base border-accent-tertiary" : "bg-canvas-base border-line-hairline text-ink-primary"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>3D Mesh</span>
              </button>
            </div>

            <span className="absolute top-4 left-4 text-[10px] font-mono text-ink-muted uppercase">
              • Real-Time WebGL 3D Mesh
            </span>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-1.5">
                  Pet Name (Laser Engraved)
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="w-full bg-canvas-surface border border-line-hairline rounded-xl px-4 py-3 text-sm font-serif font-bold text-ink-primary focus:ring-2 focus:ring-accent-primary focus:outline-none uppercase"
                  placeholder="e.g. MISO"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-1.5">
                  Emergency Phone #
                </label>
                <input
                  type="text"
                  maxLength={14}
                  value={phoneNum}
                  onChange={(e) => setPhoneNum(e.target.value)}
                  className="w-full bg-canvas-surface border border-line-hairline rounded-xl px-4 py-3 text-sm font-mono text-ink-primary focus:ring-2 focus:ring-accent-primary focus:outline-none"
                  placeholder="e.g. 555-0199"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-ink-primary uppercase mb-2">
                Geometric Silhouette
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "hexagon", label: "Hexagon" },
                  { id: "bone", label: "Curved Bone" },
                  { id: "arch", label: "Arch Pod" },
                  { id: "circle", label: "Classic Orb" }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setTagShape(s.id)}
                    className={`py-3 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      tagShape === s.id
                        ? "bg-ink-primary text-canvas-base border-ink-primary shadow-warm-sm scale-105"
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
                  { id: "brass", label: "Gold Brass", hex: "#D4AF37", note: "Hand-Polished" },
                  { id: "silver", label: "Brushed Steel", hex: "#C0C0C0", note: "Surgical 316L" },
                  { id: "espresso", label: "Espresso PVD", hex: "#3A2E27", note: "Matte Ceramic" }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMetalFinish(m.id)}
                    className={`flex flex-col p-3 rounded-xl border text-left transition-all ${
                      metalFinish === m.id
                        ? "border-accent-primary bg-canvas-surface shadow-warm-sm ring-1 ring-accent-primary"
                        : "border-line-hairline bg-canvas-surface/50 hover:bg-canvas-surface"
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-4 h-4 rounded-full border border-line-hairline" style={{ backgroundColor: m.hex }} />
                      <span className="text-xs font-bold text-ink-primary">{m.label}</span>
                    </div>
                    <span className="text-[10px] text-ink-muted mt-1 font-mono">{m.note}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-line-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-mono text-ink-muted">Custom Laser Engraving Included</span>
                <span className="font-mono text-3xl font-extrabold text-ink-primary">$${tagProduct.price} USD</span>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full sm:w-auto bg-accent-primary hover:bg-accent-hover text-canvas-base px-8 py-4 rounded-full font-semibold text-sm transition-all shadow-warm-md flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Customized 3D Tag to Bag</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
