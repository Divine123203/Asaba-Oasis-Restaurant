import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Check, X, ChevronRight, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './MyOrdersPage.css';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { checkOrderStatus, notifyOrderCancelled } from '../services/telegramService';

const MyOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [deleteId, setDeleteId] = useState(null); // ID of order to delete
    const navigate = useNavigate();

    useEffect(() => {
        const storedHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
        setOrders(storedHistory);

        // POLL: Check status for all pending orders every 3 seconds
        const pollInterval = setInterval(() => {
            const currentHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            const pendingOrders = currentHistory.filter(o => o.status === 'pending');

            if (pendingOrders.length > 0) {
                const checkStatuses = async () => {
                    let updated = false;
                    const newHistory = [...currentHistory];

                    for (let order of pendingOrders) {
                        const newStatus = await checkOrderStatus(order.orderId);
                        if (newStatus && newStatus !== 'pending') {
                            // Update order in local list
                            const index = newHistory.findIndex(o => o.orderId === order.orderId);
                            if (index !== -1) {
                                newHistory[index].status = newStatus;
                                updated = true;
                            }
                        }
                    }

                    if (updated) {
                        setOrders(newHistory);
                        localStorage.setItem('orderHistory', JSON.stringify(newHistory));
                        window.dispatchEvent(new Event('orderStatusChanged'));
                    }
                };

                checkStatuses();
            }
        }, 3000);

        return () => clearInterval(pollInterval);
    }, []);

    const viewOrder = (order) => {
        // Set as current order to view details in the tracking page
        localStorage.setItem('currentOrder', JSON.stringify(order));
        navigate('/order-tracking');
    };

    const handleDeleteClick = (e, orderId) => {
        e.stopPropagation();
        setDeleteId(orderId);
    };

    const confirmDelete = () => {
        if (deleteId) {
            const orderToDelete = orders.find(o => o.orderId === deleteId);

            // If it was pending, notify the CEO
            if (orderToDelete && orderToDelete.status === 'pending') {
                notifyOrderCancelled(orderToDelete.orderId, orderToDelete.customer.name);
            }

            const updatedOrders = orders.filter(o => o.orderId !== deleteId);
            setOrders(updatedOrders);
            localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
            window.dispatchEvent(new Event('orderStatusChanged'));
            setDeleteId(null);
        }
    };

    return (
        <div className="my-orders-page">
            <Navbar />
            <div className="orders-container container">
                <div className="orders-header">
                    <Link to="/" className="back-link"><ArrowLeft size={20} /> Home</Link>
                    <h1 className="serif">My Orders</h1>
                </div>

                {orders.length === 0 ? (
                    <div className="no-orders">
                        <p>No past orders found.</p>
                        <Link to="/menu" className="browse-btn-orders">Browse Menu</Link>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map((order) => (
                            <motion.div
                                key={order.orderId}
                                className="order-card-row"
                                whileHover={{ scale: 1.01 }}
                                onClick={() => viewOrder(order)}
                            >
                                <div className="order-row-left">
                                    <div className={`status-dot ${order.status}`}></div>
                                    <div className="order-info">
                                        <h3>Order #{order.orderId}</h3>
                                        <span className="order-date">
                                            {new Date(order.timestamp).toLocaleDateString()} at {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </div>

                                <div className="order-row-right">
                                    <span className="order-total">₦{order.total.toLocaleString()}</span>
                                    <div className={`status-badge ${order.status}`}>
                                        {order.status === 'pending' && 'Pending'}
                                        {order.status === 'accepted' && 'Accepted'}
                                        {order.status === 'rejected' && 'Declined'}
                                    </div>
                                    <button
                                        className="delete-order-btn"
                                        onClick={(e) => handleDeleteClick(e, order.orderId)}
                                        title="Delete Order"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                    <ChevronRight size={18} className="arrow-icon" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            <DeleteConfirmModal
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
};

export default MyOrdersPage;
