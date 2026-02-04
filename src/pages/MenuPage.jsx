import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { menuData } from '../data/menuData';
import menuHeroImg from '../assets/images/menu_hero.png';
import './MenuPage.css';
import { useCart } from '../context/CartContext';


const MenuPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [sortBy, setSortBy] = useState('default');
    const [searchSubmitted, setSearchSubmitted] = useState(false);
    const menuGridRef = useRef(null);
    const { addToCart } = useCart();

    // Filter and search logic
    const filteredAndSortedItems = useMemo(() => {
        let items = menuData.items;

        // Filter by category
        if (activeCategory !== 'All') {
            items = items.filter(item => item.category === activeCategory);
        }

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            items = items.filter(item =>
                item.name.toLowerCase().includes(query) ||
                (item.description && item.description.toLowerCase().includes(query)) ||
                item.category.toLowerCase().includes(query)
            );
        }

        // Sort items
        if (sortBy === 'price-low') {
            items = [...items].sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            items = [...items].sort((a, b) => b.price - a.price);
        } else if (sortBy === 'name') {
            items = [...items].sort((a, b) => a.name.localeCompare(b.name));
        }

        return items;
    }, [searchQuery, activeCategory, sortBy]);

    // Scroll to menu grid when category, sort changes, or search is submitted
    useEffect(() => {
        if (menuGridRef.current) {
            // Scroll if filters are active OR if search was submitted
            const shouldScroll =
                activeCategory !== 'All' ||
                sortBy !== 'default' ||
                searchSubmitted;

            if (shouldScroll) {
                const yOffset = -120; // Offset for fixed navbar
                const element = menuGridRef.current;
                const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

                window.scrollTo({ top: y, behavior: 'smooth' });

                // Reset search submitted flag after scrolling
                if (searchSubmitted) {
                    setTimeout(() => setSearchSubmitted(false), 100);
                }
            }
        }
    }, [activeCategory, sortBy, searchSubmitted]);

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            setSearchSubmitted(true);
        }
    };

    const clearSearch = () => {
        setSearchQuery('');
        setSearchSubmitted(false);
    };

    return (
        <div className="menu-page">
            <Navbar />

            {/* Hero Section - Clean with just title */}
            <section className="menu-page-hero">
                <div className="hero-image-wrapper">
                    <img src={menuHeroImg} alt="Premium food spread" className="hero-image" />
                    <div className="hero-overlay"></div>
                </div>
                <div className="container hero-content">
                    <motion.div
                        className="menu-page-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="section-title">Full Menu</h1>
                        <p className="serif menu-subtitle">Explore our complete collection of premium offerings</p>
                    </motion.div>
                </div>
            </section>

            {/* Controls Section - Search, Filters, Sort */}
            <section className="menu-controls-section">
                <div className="container">
                    <div className="controls-wrapper glass">
                        {/* Search Bar */}
                        <motion.div
                            className="search-container"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="search-wrapper">
                                <Search className="search-icon" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by name, category, or description..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={handleSearchKeyDown}
                                    className="search-input"
                                />
                                {searchQuery && (
                                    <button onClick={clearSearch} className="clear-search">
                                        <X size={18} />
                                    </button>
                                )}
                            </div>
                        </motion.div>

                        {/* Category Filters */}
                        <motion.div
                            className="category-filter"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <div className="filter-wrapper">
                                {menuData.categories.map((cat, index) => (
                                    <motion.button
                                        key={cat}
                                        className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(cat)}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.3 + index * 0.02 }}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {cat}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Sort Options */}
                        <motion.div
                            className="sort-container"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <label htmlFor="sort-select">Sort by:</label>
                            <select
                                id="sort-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="default">Default</option>
                                <option value="name">Name (A-Z)</option>
                                <option value="price-low">Price (Low to High)</option>
                                <option value="price-high">Price (High to Low)</option>
                            </select>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Menu Items Grid */}
            <section className="menu-page-content section-padding" ref={menuGridRef}>
                <div className="container">
                    {filteredAndSortedItems.length > 0 ? (
                        <>
                            <p className="results-count">
                                Showing {filteredAndSortedItems.length} {filteredAndSortedItems.length === 1 ? 'item' : 'items'}
                            </p>
                            <motion.div className="menu-grid">
                                <AnimatePresence mode="popLayout">
                                    {filteredAndSortedItems.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            className={`menu-card ${item.image ? 'has-image' : ''}`}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {item.image && (
                                                <div className="menu-card-image">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                    <div className="image-overlay"></div>
                                                </div>
                                            )}
                                            <div className="menu-card-content">
                                                <div className="menu-info">
                                                    <h4 className="serif">{item.name}</h4>
                                                    <p className="category-badge">{item.category}</p>
                                                    <p className="description">
                                                        {item.description || 'A premium selection from our kitchen.'}
                                                    </p>
                                                </div>
                                                <div className="menu-card-footer">
                                                    <div className="menu-price serif">
                                                        ₦{item.price.toLocaleString()}
                                                    </div>
                                                    <button
                                                        className="add-to-cart-btn"
                                                        onClick={() => addToCart(item)}
                                                        title="Add to Cart"
                                                    >
                                                        <ShoppingBag size={18} />
                                                        <span>Add</span>
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="menu-card-border"></div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        </>
                    ) : (
                        <motion.div
                            className="no-results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <p>No items found matching your search.</p>
                            <button onClick={clearSearch} className="reset-btn">
                                Clear Search
                            </button>
                        </motion.div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default MenuPage;
