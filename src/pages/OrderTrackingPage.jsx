import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Save, ArrowLeft, ShoppingBag, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './OrderTrackingPage.css';

const OrderTrackingPage = () => {
    const [order, setOrder] = useState(null);
    const [status, setStatus] = useState('pending'); // pending, accepted
    const navigate = useNavigate();

    useEffect(() => {
        // Load order from local storage
        const storedOrder = localStorage.getItem('currentOrder');
        if (!storedOrder) {
            navigate('/menu');
            return;
        }

        const parsedOrder = JSON.parse(storedOrder);
        setOrder(parsedOrder);

        // Use saved status if available
        if (parsedOrder.status && parsedOrder.status !== 'pending') {
            setStatus(parsedOrder.status);
            return;
        }

        // Import polling function
        import('../services/telegramService').then(({ checkOrderStatus }) => {
            const pollInterval = setInterval(async () => {
                const newStatus = await checkOrderStatus(parsedOrder.orderId);

                if (newStatus) {
                    setStatus(newStatus);
                    // Update local storage - current order
                    parsedOrder.status = newStatus;
                    localStorage.setItem('currentOrder', JSON.stringify(parsedOrder));

                    // Sync with history so the badge disappears
                    const history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
                    const orderIndex = history.findIndex(o => o.orderId === parsedOrder.orderId);
                    if (orderIndex !== -1) {
                        history[orderIndex].status = newStatus;
                        localStorage.setItem('orderHistory', JSON.stringify(history));
                    }

                    window.dispatchEvent(new Event('orderStatusChanged'));

                    // Stop polling once resolved
                    clearInterval(pollInterval);
                }
            }, 3000); // Check every 3 seconds

            // Cleanup
            return () => clearInterval(pollInterval);
        });
    }, [navigate]);

    if (!order) return null;

    return (
        <div className="order-tracking-page">
            <Navbar />

            <div className="tracking-container container">
                <motion.div
                    className="status-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={`status-icon-wrapper ${status}`}>
                        {status === 'pending' ? (
                            <Clock size={48} className="pulse" />
                        ) : status === 'accepted' ? (
                            <Check size={48} />
                        ) : (
                            <X size={48} />
                        )}
                    </div>

                    <h2 className="serif status-title">
                        {status === 'pending' && 'Order Sent to Kitchen'}
                        {status === 'accepted' && 'Order Accepted!'}
                        {status === 'rejected' && 'Order Declined'}
                    </h2>

                    <p className="status-message">
                        {status === 'pending' && 'Please wait while we confirm your reservation...'}
                        {status === 'accepted' && 'Your order has been confirmed. See you soon!'}
                        {status === 'rejected' && 'Sorry, we are unable to fulfill your order at this time.'}
                    </p>

                    {status === 'accepted' && (
                        <motion.div
                            className="receipt glass"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="receipt-header">
                                <h3 className="serif">Asaba Oasis</h3>
                                <div className="receipt-meta">
                                    <span>Order #{order.orderId}</span>
                                    <span>{new Date(order.timestamp).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div className="receipt-divider"></div>

                            <div className="receipt-customer">
                                <p><strong>User:</strong> {order.customer.name}</p>
                                <p><strong>Service:</strong> {order.serviceType}</p>
                            </div>

                            <div className="receipt-items">
                                {order.items.map((item, index) => (
                                    <div key={index} className="receipt-item">
                                        <span>{item.quantity}x {item.name}</span>
                                        <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="receipt-divider"></div>

                            <div className="receipt-total">
                                <span>Total Status</span>
                                <span className="ammount">₦{order.total.toLocaleString()}</span>
                            </div>

                            <div className="receipt-footer">
                                <p>Payment updates upon arrival</p>
                                <button className="save-btn" onClick={() => window.print()}>
                                    <Save size={16} /> Save Receipt
                                </button>
                            </div>
                        </motion.div>
                    )}

                    <div className="tracking-actions">
                        <Link to="/" className="back-home-btn">
                            <ArrowLeft size={18} /> Back to Home
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default OrderTrackingPage;
