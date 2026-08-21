import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw, Sparkles, Layers } from "lucide-react";

export default function ThreeProductViewer({ product }) {
  const mountRef = useRef(null);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xf4f0e9, 1.5);
    scene.add(ambient);

    const light1 = new THREE.DirectionalLight(0xff6f3c, 2.5);
    light1.position.set(5, 10, 7);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0xd4af37, 2.0);
    light2.position.set(-5, -5, -5);
    scene.add(light2);

    // 3D Sculptural Representation based on product category
    const group = new THREE.Group();
    scene.add(group);

    let mainMesh;
    if (product.category === "apparel") {
      const geo = new THREE.CylinderGeometry(1.4, 1.8, 3.2, 32);
      const mat = new THREE.MeshStandardMaterial({
        color: 0xe4dcd1,
        roughness: 0.8,
        metalness: 0.1,
        wireframe
      });
      mainMesh = new THREE.Mesh(geo, mat);
    } else if (product.category === "walk-travel") {
      const geo = new THREE.TorusGeometry(2.0, 0.35, 24, 64);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x3a2e27,
        roughness: 0.4,
        metalness: 0.6,
        wireframe
      });
      mainMesh = new THREE.Mesh(geo, mat);
    } else {
      const geo = new THREE.TorusKnotGeometry(1.6, 0.45, 64, 16);
      const mat = new THREE.MeshStandardMaterial({
        color: 0xff6f3c,
        roughness: 0.3,
        metalness: 0.8,
        wireframe
      });
      mainMesh = new THREE.Mesh(geo, mat);
    }

    group.add(mainMesh);

    // Orbit Drag Interaction
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      group.rotation.y += dx * 0.01;
      group.rotation.x += dy * 0.01;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    let animationId;
    const animate = () => {
      if (autoRotate && !isDragging) {
        group.rotation.y += 0.01;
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
      renderer.dispose();
    };
  }, [product, wireframe, autoRotate]);

  return (
    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-canvas-surface to-canvas-card border border-line-hairline flex flex-col items-center justify-center select-none shadow-warm-md">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      <div className="absolute top-4 left-4 flex items-center space-x-2 bg-canvas-base/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-line-hairline text-[11px] font-mono text-ink-primary shadow-warm-sm">
        <Sparkles className="w-3.5 h-3.5 text-accent-primary" />
        <span>3D Spatial Inspector</span>
      </div>

      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className="bg-canvas-base/90 backdrop-blur-md hover:bg-canvas-base text-ink-primary px-3 py-1.5 rounded-lg border border-line-hairline text-xs font-mono flex items-center space-x-1.5 shadow-warm-sm"
        >
          <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? "animate-spin" : ""}`} />
          <span>{autoRotate ? "Auto Spin" : "Paused"}</span>
        </button>

        <button
          onClick={() => setWireframe(!wireframe)}
          className="bg-canvas-base/90 backdrop-blur-md hover:bg-canvas-base text-ink-primary px-3 py-1.5 rounded-lg border border-line-hairline text-xs font-mono flex items-center space-x-1.5 shadow-warm-sm"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{wireframe ? "Solid View" : "Mesh Wire"}</span>
        </button>
      </div>
    </div>
  );
}
