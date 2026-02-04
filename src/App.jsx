import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Loading from './components/Loading';

import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';

// Lazy load pages for performance optimization
const HomePage = lazy(() => import('./pages/HomePage'));
const MenuPage = lazy(() => import('./pages/MenuPage'));
const OrderTrackingPage = lazy(() => import('./pages/OrderTrackingPage'));
const MyOrdersPage = lazy(() => import('./pages/MyOrdersPage'));

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <Router>
      <CartProvider>
        <ScrollToTop />
        <CartDrawer />
        <div className="app">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/order-tracking" element={<OrderTrackingPage />} />
              <Route path="/my-orders" element={<MyOrdersPage />} />
            </Routes>
          </Suspense>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;

