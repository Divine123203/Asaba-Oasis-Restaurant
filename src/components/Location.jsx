import React from 'react';
import { motion } from 'framer-motion';
import './Location.css';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Location = () => {
    return (
        <section id="location" className="location section-padding">
            <div className="container location-grid">
                <motion.div
                    className="location-info"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Visit Us</h2>
                    <h3 className="serif">Find the Oasis</h3>
                    <p className="location-desc">
                        Nestled in the serene Junior Staff Quarters of Asaba, we provide
                        an escape from the city's hustle.
                    </p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <MapPin className="gold" size={24} />
                            <div>
                                <h4>Address</h4>
                                <p>No 3 Junior Staff Quarters Road, opposite Okpanam Road, Asaba, Delta State.</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <Phone className="gold" size={24} />
                            <div>
                                <h4>Phone</h4>
                                <p>+234 8138222541</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <Mail className="gold" size={24} />
                            <div>
                                <h4>Email</h4>
                                <p>debayview@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="hours-card glass"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="card-inner">
                        <Clock className="gold clock-icon" size={40} />
                        <h4 className="serif">Opening Hours</h4>
                        <div className="hours-list">
                            <div className="hour-row">
                                <span>Monday - Sunday</span>
                                <span className="gold">07:00 AM - 11:59 PM</span>
                            </div>
                            <div className="hour-note">
                                *Open daily for breakfast, lunch, and dinner.
                            </div>
                        </div>
                        <button className="btn-primary" style={{ width: '100%', marginTop: '2rem' }}>Get Directions</button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Location;
