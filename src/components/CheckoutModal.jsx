import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, MapPin, CheckCircle, Loader } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { sendOrderToTelegram } from '../services/telegramService';
import './CheckoutModal.css';

const CheckoutModal = ({ isOpen, onClose }) => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        serviceType: 'Dine-in'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const orderId = Math.floor(1000 + Math.random() * 9000); // Generate nice 4-digit ID

        const orderDetails = {
            orderId,
            customer: {
                name: formData.name,
                phone: formData.phone
            },
            serviceType: formData.serviceType,
            items: cartItems,
            total: cartTotal
        };

        // Send to Telegram
        const result = await sendOrderToTelegram(orderDetails);

        if (result.success || result.error === "Configuration missing") {
            // Even if config is missing (for demo), we proceed to the tracking page
            // to show the UI workflow.

            // Save to currentOrder (for immediate tracking)
            const newOrder = {
                ...orderDetails,
                status: 'pending',
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('currentOrder', JSON.stringify(newOrder));

            // Save to orderHistory (for My Orders list)
            const history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            history.unshift(newOrder); // Add to beginning
            localStorage.setItem('orderHistory', JSON.stringify(history));

            clearCart();
            onClose();
            navigate('/order-tracking');
        } else {
            alert("Failed to place order. Please check your internet connection.");
        }

        setIsLoading(false);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="checkout-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <motion.div
                    className="checkout-modal glass"
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                >
                    <button className="close-modal-btn" onClick={onClose}>
                        <X size={24} />
                    </button>

                    <div className="checkout-header">
                        <h2 className="serif">Secure Your Order</h2>
                        <p>Complete your details to send instantly to our kitchen.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="checkout-form">
                        <div className="form-group">
                            <label><User size={18} /> Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label><Phone size={18} /> Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                placeholder="080..."
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label><MapPin size={18} /> Service Type</label>
                            <div className="service-options">
                                <button
                                    type="button"
                                    className={`service-btn ${formData.serviceType === 'Dine-in' ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, serviceType: 'Dine-in' })}
                                >
                                    Dine-in Reservation
                                </button>
                                <button
                                    type="button"
                                    className={`service-btn ${formData.serviceType === 'Pickup' ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, serviceType: 'Pickup' })}
                                >
                                    Priority Pickup
                                </button>
                            </div>
                        </div>

                        <div className="order-summary-mini">
                            <div className="summary-row">
                                <span>Items ({cartItems.length})</span>
                                <span>₦{cartTotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <button type="submit" className="confirm-order-btn" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader className="spin" size={20} /> Processing...
                                </>
                            ) : (
                                <>
                                    Confirm Order - ₦{cartTotal.toLocaleString()}
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default CheckoutModal;
