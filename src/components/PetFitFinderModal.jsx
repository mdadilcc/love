import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { BREEDS_DATABASE } from "../data/breeds";
import { X, Sparkles, Check, Ruler, Info } from "lucide-react";

export default function PetFitFinderModal() {
  const { isFitFinderOpen, closeFitFinder, activePet, setActivePet } = useStore();
  const [petName, setPetName] = useState(activePet.name);
  const [selectedBreedId, setSelectedBreedId] = useState(
    BREEDS_DATABASE.find((b) => b.name === activePet.breed)?.id || "french-bulldog"
  );
  const [petWeight, setPetWeight] = useState(activePet.weightLbs || 24);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeFitFinder();
    };
    if (isFitFinderOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isFitFinderOpen, closeFitFinder]);

  if (!isFitFinderOpen) return null;

  const currentBreed = BREEDS_DATABASE.find((b) => b.id === selectedBreedId) || BREEDS_DATABASE[0];

  const handleSave = () => {
    setActivePet({
      name: petName || "My Companion",
      type: currentBreed.type,
      breed: currentBreed.name,
      weightLbs: Number(petWeight),
      recommendedSize: currentBreed.recommendedSize
    });
    closeFitFinder();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-primary/60 backdrop-blur-sm" onClick={closeFitFinder} />

      {/* Modal Card */}
      <div className="relative bg-canvas-base border border-line-hairline rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-warm-xl max-h-[90vh] overflow-y-auto z-10">
        <button
          onClick={closeFitFinder}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-canvas-surface text-ink-muted hover:text-ink-primary transition-colors"
          aria-label="Close Fit Finder"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-accent-primary mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Fit Advisor</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-ink-primary">
          Breed Morphology & Size Calculator
        </h3>
        <p className="text-xs text-ink-muted mt-1.5">
          We calculate precise neck, chest, and back clearance based on 400+ anatomical 3D scans.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-ink-primary mb-1.5">
              Companion Name
            </label>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              className="w-full bg-canvas-surface border border-line-hairline rounded-xl px-4 py-3 text-sm font-semibold text-ink-primary focus:ring-2 focus:ring-accent-primary focus:outline-none"
              placeholder="e.g. Miso"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-ink-primary mb-1.5">
              Select Breed Archetype
            </label>
            <select
              value={selectedBreedId}
              onChange={(e) => setSelectedBreedId(e.target.value)}
              className="w-full bg-canvas-surface border border-line-hairline rounded-xl px-4 py-3 text-sm font-medium text-ink-primary focus:ring-2 focus:ring-accent-primary focus:outline-none"
            >
              <optgroup label="🐕 Dog Breeds">
                {BREEDS_DATABASE.filter((b) => b.type === "dog").map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </optgroup>
              <optgroup label="🐈 Cat Breeds">
                {BREEDS_DATABASE.filter((b) => b.type === "cat").map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="font-semibold uppercase text-ink-primary">Weight:</span>
              <span className="font-bold text-accent-primary">{petWeight} lbs</span>
            </div>
            <input
              type="range"
              min="3"
              max="90"
              value={petWeight}
              onChange={(e) => setPetWeight(e.target.value)}
              className="w-full accent-accent-primary cursor-pointer"
            />
          </div>

          <div className="bg-canvas-surface rounded-2xl p-4 border border-line-hairline space-y-3 shadow-warm-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-ink-muted">RECOMMENDED SIZE:</span>
              <span className="bg-accent-primary text-canvas-base text-xs font-mono font-bold px-3 py-1 rounded-full shadow-warm-sm">
                SIZE {currentBreed.recommendedSize}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono text-ink-primary pt-2 border-t border-line-hairline">
              <div>Chest Girth: <strong>{currentBreed.chest}</strong></div>
              <div>Neck Girth: <strong>{currentBreed.neck}</strong></div>
            </div>

            <div className="flex items-start space-x-2 text-[11px] text-ink-muted pt-1">
              <Info className="w-3.5 h-3.5 text-accent-primary flex-shrink-0 mt-0.5" />
              <span>{currentBreed.morphologyNote}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-end space-x-3">
          <button
            onClick={closeFitFinder}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-ink-muted hover:text-ink-primary transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-accent-primary hover:bg-accent-hover text-canvas-base px-6 py-3 rounded-full text-xs font-semibold shadow-warm-md flex items-center space-x-2 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Apply Sizing to Store</span>
          </button>
        </div>
      </div>
    </div>
  );
}
