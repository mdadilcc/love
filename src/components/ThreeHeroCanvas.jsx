import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Dynamic Lighting
    const ambientLight = new THREE.AmbientLight(0xf4f0e9, 1.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xff6f3c, 2.5);
    dirLight1.position.set(10, 15, 10);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xd4af37, 2.0);
    dirLight2.position.set(-10, -10, -5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x7b4f6e, 3, 25);
    pointLight.position.set(0, 0, 8);
    scene.add(pointLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Central Metallic Torus (Collar Ring)
    const torusGeo = new THREE.TorusGeometry(3.8, 0.45, 32, 100);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.92,
      roughness: 0.18,
      wireframe: false
    });
    const mainTorus = new THREE.Mesh(torusGeo, goldMat);
    group.add(mainTorus);

    // 2. Floating Octahedron (Gem Tag)
    const octGeo = new THREE.OctahedronGeometry(1.6);
    const plumMat = new THREE.MeshStandardMaterial({
      color: 0x7b4f6e,
      metalness: 0.85,
      roughness: 0.25,
      wireframe: false
    });
    const octMesh = new THREE.Mesh(octGeo, plumMat);
    octMesh.position.set(4.5, 2.5, -2);
    group.add(octMesh);

    // 3. Floating Icosahedron (Playful Ball)
    const icoGeo = new THREE.IcosahedronGeometry(1.2, 0);
    const persimmonMat = new THREE.MeshStandardMaterial({
      color: 0xff6f3c,
      metalness: 0.7,
      roughness: 0.3
    });
    const icoMesh = new THREE.Mesh(icoGeo, persimmonMat);
    icoMesh.position.set(-4.5, -2.5, 1);
    group.add(icoMesh);

    // 4. Floating Particles
    const particlesCount = 45;
    const particleGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const particleMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.2 });
    const particleGroup = new THREE.Group();
    
    for (let i = 0; i < particlesCount; i++) {
      const p = new THREE.Mesh(particleGeo, particleMat);
      p.position.set(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 10
      );
      particleGroup.add(p);
    }
    group.add(particleGroup);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.y = elapsedTime * 0.25 + targetX * 0.6;
      group.rotation.x = Math.sin(elapsedTime * 0.2) * 0.2 + -targetY * 0.6;

      mainTorus.rotation.z = elapsedTime * 0.15;
      octMesh.rotation.x = elapsedTime * 0.5;
      octMesh.rotation.y = elapsedTime * 0.4;
      icoMesh.rotation.x = -elapsedTime * 0.6;
      icoMesh.rotation.z = elapsedTime * 0.3;

      particleGroup.children.forEach((p, idx) => {
        p.position.y += Math.sin(elapsedTime * 1.5 + idx) * 0.005;
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-80"
      aria-hidden="true"
    />
  );
}
