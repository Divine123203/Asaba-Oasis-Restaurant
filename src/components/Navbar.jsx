import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { Menu, X, Home, BookOpen, UtensilsCrossed, MapPin, Clock, ShoppingBag } from 'lucide-react';
import logoImg from '../assets/images/logo.png';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hasPendingOrder, setHasPendingOrder] = useState(false);
    const [pendingCount, setPendingCount] = useState(0);
    const { cartCount, toggleCart } = useCart();
    const location = useLocation();
    const navigate = useNavigate();

    // Check for pending orders to show notification dot
    useEffect(() => {
        const checkPending = () => {
            const history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            const pendingOrders = history.filter(order => order.status === 'pending');
            setHasPendingOrder(pendingOrders.length > 0);
            setPendingCount(pendingOrders.length);
        };

        checkPending(); // Initial check
        const interval = setInterval(checkPending, 5000); // Check every 5s

        // Listen for internal app updates
        window.addEventListener('orderStatusChanged', checkPending);

        return () => {
            clearInterval(interval);
            window.removeEventListener('orderStatusChanged', checkPending);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const navLinks = [
        {
            name: 'Home',
            href: '#hero',
            route: '/',
            icon: Home,
            description: 'Welcome to Asaba Oasis'
        },
        {
            name: 'Story',
            href: '#about',
            route: '/',
            icon: BookOpen,
            description: 'Discover our journey'
        },
        {
            name: 'Menu',
            href: '/menu',
            route: '/menu',
            icon: UtensilsCrossed,
            description: 'Explore our culinary delights'
        },
        {
            name: 'Find Us',
            href: '#location',
            route: '/',
            icon: MapPin,
            description: 'Visit our location'
        },
        {
            name: 'My Orders',
            href: '/my-orders',
            route: '/my-orders',
            icon: Clock,
            description: 'Track your recent orders'
        },
    ];

    const handleNavClick = (link) => {
        setIsMenuOpen(false);

        // If it's a different route (e.g. from Menu to Home/Story)
        if (link.route !== location.pathname) {
            // If the link has a hash (e.g., /#about), navigate to it
            if (link.href.startsWith('#')) {
                navigate('/' + link.href);
            } else {
                // Regular route navigation
                navigate(link.href);
            }
        } else {
            // Same page navigation (scrolling)
            if (link.href.startsWith('#')) {
                const element = document.querySelector(link.href);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    };

    return (
        <>
            <motion.nav
                className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="container nav-content">
                    <div className="nav-left">
                        <Link to="/" className="logo">
                            <img src={logoImg} alt="Asaba Oasis Logo" className="logo-img" />
                        </Link>
                    </div>

                    <div className={`nav-center ${isMenuOpen ? 'mobile-open' : ''}`}>
                        {navLinks.map((link, index) => {
                            const isPending = link.name === 'My Orders' && hasPendingOrder;

                            return (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    className="nav-link-relative"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick(link);
                                    }}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                >
                                    {link.name}
                                    {isPending && (
                                        <span className="nav-dot"></span>
                                    )}
                                </motion.a>
                            );
                        })}
                    </div>

                    <div className="nav-right">
                        <div className="cart-icon-wrapper" onClick={toggleCart}>
                            <ShoppingBag size={24} className="cart-icon" />
                            {cartCount > 0 && (
                                <span className="cart-badge">{cartCount}</span>
                            )}
                        </div>
                        <motion.button
                            className="reservation-btn"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Reserve
                        </motion.button>
                        <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="mobile-menu-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Drawer */}
                        <motion.div
                            className="mobile-menu-drawer"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            {/* Header */}
                            <div className="mobile-menu-header">
                                <img src={logoImg} alt="Asaba Oasis" className="mobile-menu-logo" />
                                <h2 className="mobile-menu-title">Asaba Oasis</h2>
                            </div>

                            {/* Menu Items */}
                            <div className="mobile-menu-items">
                                {navLinks.map((link, index) => {
                                    const IconComponent = link.icon;
                                    return (
                                        <motion.div
                                            key={link.name}
                                            className="mobile-menu-item"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            onClick={() => handleNavClick(link)}
                                        >
                                            <div className="mobile-menu-item-icon">
                                                <IconComponent size={22} />
                                            </div>
                                            <div className="mobile-menu-item-content">
                                                <span className="mobile-menu-item-name">
                                                    {link.name}
                                                    {link.name === 'My Orders' && hasPendingOrder && (
                                                        <span className="nav-dot-mobile"></span>
                                                    )}
                                                </span>
                                                <span className="mobile-menu-item-desc">{link.description}</span>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* CTA Button */}
                            <motion.button
                                className="mobile-menu-cta"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Make a Reservation
                            </motion.button>

                            {/* Footer Links */}
                            <div className="mobile-menu-footer">
                                <div className="mobile-menu-footer-item">
                                    <Clock size={16} />
                                    <span>Open Daily: 11AM - 11PM</span>
                                </div>
                                <a href="#" className="mobile-menu-footer-link">Privacy Policy</a>
                                <a href="#" className="mobile-menu-footer-link">Terms & Conditions</a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
