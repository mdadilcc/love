import React from "react";
import { useStore } from "./store/useStore";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PetFitFinderModal from "./components/PetFitFinderModal";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";

// Pages
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ThankYouPage from "./pages/ThankYouPage";

export default function App() {
  const { currentPage } = useStore();

  const renderPage = () => {
    switch (currentPage) {
      case "shop":
        return <ShopPage />;
      case "product":
        return <ProductDetailPage />;
      case "cart":
        return <CartPage />;
      case "checkout":
        return <CheckoutPage />;
      case "thankyou":
        return <ThankYouPage />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-canvas-base text-ink-primary selection:bg-accent-primary selection:text-canvas-base flex flex-col justify-between">
      <div>
        <Navbar />
        <main>{renderPage()}</main>
      </div>

      <Footer />

      {/* Global Modals & Overlays */}
      <PetFitFinderModal />
      <CartDrawer />
      <Toast />
    </div>
  );
}
