import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, X, AlertTriangle } from 'lucide-react';
import './DeleteConfirmModal.css';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="delete-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <motion.div
                    className="delete-modal glass"
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                >
                    <button className="close-delete-btn" onClick={onClose}>
                        <X size={24} />
                    </button>

                    <div className="delete-icon-wrapper">
                        <Trash2 size={32} />
                    </div>

                    <h2 className="serif">Delete Order?</h2>
                    <p>This action cannot be undone. Are you sure you want to remove this order from your history?</p>

                    <div className="delete-actions">
                        <button className="cancel-btn" onClick={onClose}>
                            Cancel
                        </button>
                        <button className="confirm-delete-btn" onClick={onConfirm}>
                            Yes, Delete
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DeleteConfirmModal;
