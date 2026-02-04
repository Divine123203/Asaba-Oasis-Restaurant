import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CheckoutModal from './CheckoutModal';
import './CartDrawer.css';

const CartDrawer = () => {
    const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    // if (!isCartOpen) return null; // REMOVED early return so CheckoutModal can exist independently

    return (
        <>
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="cart-drawer-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                        />

                        {/* Drawer */}
                        <motion.div
                            className="cart-drawer"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className="cart-header">
                                <h2 className="serif">Your Order</h2>
                                <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="cart-items">
                                {cartItems.length === 0 ? (
                                    <div className="empty-cart">
                                        <ShoppingBag size={64} className="empty-cart-icon" />
                                        <h3>Your cart is empty</h3>
                                        <p>Looks like you haven't added anything yet.</p>
                                        <button className="browse-btn" onClick={() => setIsCartOpen(false)}>
                                            Browse Menu
                                        </button>
                                    </div>
                                ) : (
                                    cartItems.map(item => (
                                        <div key={item.id} className="cart-item">
                                            {item.image && (
                                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                            )}
                                            <div className="cart-item-details">
                                                <div>
                                                    <div className="cart-item-name">{item.name}</div>
                                                    <div className="cart-item-price">₦{item.price.toLocaleString()}</div>
                                                </div>
                                                <div className="cart-item-controls">
                                                    <div className="quantity-controls">
                                                        <button
                                                            className="quantity-btn"
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="quantity-text">{item.quantity}</span>
                                                        <button
                                                            className="quantity-btn"
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <button
                                                        className="remove-btn"
                                                        onClick={() => removeFromCart(item.id)}
                                                        title="Remove item"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cartItems.length > 0 && (
                                <div className="cart-footer">
                                    <div className="cart-total">
                                        <span className="total-label">Total</span>
                                        <span className="total-amount">₦{cartTotal.toLocaleString()}</span>
                                    </div>
                                    <button
                                        className="checkout-btn"
                                        onClick={() => {
                                            setIsCartOpen(false); // Close drawer
                                            setIsCheckoutOpen(true); // Open modal
                                        }}
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
            />
        </>
    );
};

export default CartDrawer;
