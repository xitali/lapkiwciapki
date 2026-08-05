import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CatalogPage from './pages/CatalogPage';
import ComingSoonPage from './pages/ComingSoonPage';
import DeliveryPage from './pages/DeliveryPage';
import PromotionsPage from './pages/PromotionsPage';
import SocialMediaPage from './pages/SocialMediaPage';
import LocationHoursPage from './pages/LocationHoursPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

// Modals & Drawers
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import PetQuizModal from './components/PetQuizModal';
import LoyaltyModal from './components/LoyaltyModal';

import { ShoppingBag, Sparkles, Phone, Compass, QrCode } from 'lucide-react';
import { playPopSound } from './utils/soundEffects';
import { api } from './services/api';

export default function App() {
  const getInitialPage = () => {
    try {
      const decodedPath = decodeURIComponent(window.location.pathname).replace(/^\/+|\/+$/g, '');
      if (!decodedPath) return 'home';
      if (decodedPath === 'oferta' || decodedPath === 'oferta-sklepu' || decodedPath === 'sklep' || decodedPath === 'produkty') {
        return 'oferta-sklepu';
      }
      if (decodedPath === 'o-nas' || decodedPath === 'zarzad' || decodedPath === 'o-nas-i-zwierzecy-zarzad') {
        return 'o-nas-i-zwierzecy-zarzad';
      }
      if (decodedPath === 'wkrotce-w-ofercie' || decodedPath === 'wkrótce-w-ofercie' || decodedPath === 'wkrotce-w-ofercie-sklepu' || decodedPath === 'wkrótce-w-ofercie-sklepu' || decodedPath === 'nowosci') {
        return 'wkrótce-w-ofercie-sklepu';
      }
      if (decodedPath === 'promocje' || decodedPath === 'aktualne-promocje') {
        return 'aktualne-promocje';
      }
      if (decodedPath === 'dostawa' || decodedPath === 'dostawa-do-domu') {
        return 'dostawa-do-domu';
      }
      if (decodedPath === 'lokalizacja' || decodedPath === 'godziny-otwarcia-i-lokalizacja' || decodedPath === 'dojazd') {
        return 'godziny-otwarcia-i-lokalizacja';
      }
      if (decodedPath === 'kontakt') {
        return 'kontakt';
      }
      if (decodedPath === 'admin' || decodedPath === 'panel') {
        return 'admin';
      }
      return decodedPath;
    } catch {
      return 'home';
    }
  };

  const [currentPage, setCurrentPage] = useState(getInitialPage);

  // Cart state with localStorage persistence
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('lapki_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Loyalty Card State
  const [isLoyaltyOpen, setIsLoyaltyOpen] = useState(false);
  const [currentUserCard, setCurrentUserCard] = useState(null);

  // Modals visibility
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Initial load of loyalty card if saved
  useEffect(() => {
    const savedCardCode = localStorage.getItem('lapki_loyalty_card_code');
    if (savedCardCode) {
      api.getLoyaltyCard(savedCardCode)
        .then(res => {
          setCurrentUserCard(res.user);
        })
        .catch(err => console.warn('Could not auto-load saved loyalty card:', err));
    }
  }, []);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync route changes
  const navigateTo = (pageKey) => {
    setCurrentPage(pageKey);
    const targetPath = pageKey === 'home' ? '/' : `/${pageKey}`;
    window.history.pushState(null, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lapki_cart', JSON.stringify(cart));
    } catch (err) {
      console.error(err);
    }
  }, [cart]);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  // Add item to cart
  const handleAddToCart = (productToAdd) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.id === productToAdd.id && item.selectedSize === productToAdd.selectedSize
      );

      const qtyToAdd = productToAdd.quantity || 1;

      if (existingIndex >= 0) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qtyToAdd
        };
        return updated;
      } else {
        return [...prevCart, {
          id: productToAdd.id,
          name: productToAdd.name,
          price: productToAdd.price,
          image: productToAdd.image,
          selectedSize: productToAdd.selectedSize || productToAdd.unit,
          quantity: qtyToAdd
        }];
      }
    });

    showToast(`🐾 Dodano do koszyka: ${productToAdd.name}`);
  };

  const handleUpdateQuantity = (itemToUpdate, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemToUpdate);
    } else {
      setCart(prevCart => prevCart.map(item => {
        if (item.id === itemToUpdate.id && item.selectedSize === itemToUpdate.selectedSize) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      }));
    }
  };

  const handleRemoveItem = (itemToRemove) => {
    setCart(prevCart => prevCart.filter(
      item => !(item.id === itemToRemove.id && item.selectedSize === itemToRemove.selectedSize)
    ));
    showToast('🗑️ Usunięto produkt z koszyka');
  };

  const handleProceedCheckout = (data) => {
    setCheckoutData(data);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCart([]);
    // Refresh loyalty points if logged in
    if (currentUserCard?.card_code) {
      api.getLoyaltyCard(currentUserCard.card_code).then(res => {
        setCurrentUserCard(res.user);
      }).catch(err => console.error(err));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col text-slate-900 selection:bg-orange-500 selection:text-white">
      
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        currentPage={currentPage}
        cartCount={cartItemCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenLoyalty={() => setIsLoyaltyOpen(true)}
        currentUserCard={currentUserCard}
        onNavigate={navigateTo}
      />

      {/* Page Content Rendering */}
      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onOpenCart={() => setIsCartOpen(true)}
            onOpenQuiz={() => setIsQuizOpen(true)}
            onOpenLoyalty={() => setIsLoyaltyOpen(true)}
            currentUserCard={currentUserCard}
            onNavigate={navigateTo}
            onAddToCart={handleAddToCart}
            onQuickView={(prod) => setSelectedProductForModal(prod)}
          />
        )}

        {currentPage === 'o-nas' && (
          <AboutPage onNavigate={navigateTo} />
        )}

        {currentPage === 'oferta-sklepu' && (
          <CatalogPage
            onOpenCart={() => setIsCartOpen(true)}
            onOpenQuiz={() => setIsQuizOpen(true)}
            onOpenLoyalty={() => setIsLoyaltyOpen(true)}
            onAddToCart={handleAddToCart}
            onQuickView={(prod) => setSelectedProductForModal(prod)}
          />
        )}

        {(currentPage === 'wkrótce-w-ofercie-sklepu' || currentPage === 'wkrotce-w-ofercie') && (
          <ComingSoonPage onNavigate={navigateTo} />
        )}

        {currentPage === 'dostawa-do-domu' && (
          <DeliveryPage onNavigate={navigateTo} />
        )}

        {currentPage === 'aktualne-promocje' && (
          <PromotionsPage onNavigate={navigateTo} />
        )}

        {currentPage === 'social-media' && (
          <SocialMediaPage />
        )}

        {currentPage === 'godziny-otwarcia-i-lokalizacja' && (
          <LocationHoursPage />
        )}

        {currentPage === 'kontakt' && (
          <ContactPage />
        )}

        {currentPage === 'admin' && (
          <AdminPage onNavigate={navigateTo} />
        )}
      </div>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={handleProceedCheckout}
      />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Pet Nutrition Advisor Quiz Modal */}
      <PetQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Loyalty Club & QR Modal */}
      <LoyaltyModal
        isOpen={isLoyaltyOpen}
        onClose={() => setIsLoyaltyOpen(false)}
        currentUserCard={currentUserCard}
        onUpdateUserCard={(user) => setCurrentUserCard(user)}
      />

      {/* Checkout & Delivery Modal (Turso DB integrated) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        checkoutData={checkoutData}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Floating Bottom Quick Bar for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2.5 px-4 flex justify-around items-center z-40 shadow-lg">
        <button
          onClick={() => navigateTo('oferta-sklepu')}
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-slate-700"
        >
          <span className="text-lg">🛍️</span>
          <span>Sklep</span>
        </button>

        <button
          onClick={() => { playPopSound(); setIsLoyaltyOpen(true); }}
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-amber-600"
        >
          <span className="text-lg">🐾</span>
          <span>Punkty QR</span>
        </button>

        <button
          onClick={() => navigateTo('wkrótce-w-ofercie-sklepu')}
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-purple-700"
        >
          <span className="text-lg">✨</span>
          <span>Nowości</span>
        </button>

        <button
          onClick={() => setIsQuizOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-pink-600"
        >
          <span className="text-lg">❓</span>
          <span>Quiz</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-1.5 bg-orange-500 text-white px-3.5 py-1.5 rounded-full font-black text-xs shadow-md"
        >
          <ShoppingBag size={15} />
          <span>Koszyk</span>
          {cartItemCount > 0 && (
            <span className="bg-white text-orange-600 rounded-full px-1.5 py-0.2 text-[10px] font-black">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

    </div>
  );
}
