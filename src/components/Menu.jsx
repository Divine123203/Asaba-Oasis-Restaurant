import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import './Menu.css';
import { menuData } from '../data/menuData';
import { useCart } from '../context/CartContext';

const Menu = () => {
    // Featured items - handpicked selection (8 items)
    const featuredItemIds = [18, 23, 24, 26, 36, 27, 14, 33];
    const featuredItems = menuData.items.filter(item => featuredItemIds.includes(item.id));
    const { addToCart } = useCart();

    return (
        <section id="menu" className="menu section-padding bg-surface">
            <div className="container">
                <motion.div
                    className="menu-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Featured Selections</h2>
                    <h3 className="serif">A Taste of Our Premium Collection</h3>
                </motion.div>

                <motion.div
                    className="menu-grid featured-grid"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {featuredItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className={`menu-card ${item.image ? 'has-image' : ''}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ y: -8 }}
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
                                    <p className="description">{item.description || 'A premium selection from our kitchen.'}</p>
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
                </motion.div>

                <motion.div
                    className="explore-menu-wrapper"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Link to="/menu" className="explore-menu-btn">
                        <span>Explore Full Menu</span>
                        <ArrowRight size={20} />
                    </Link>
                    <p className="explore-subtitle">Discover our complete collection of premium offerings</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Menu;

