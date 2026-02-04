import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import heroImage from '../assets/images/hero.png';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <motion.div
                className="hero-background"
                style={{ willChange: 'transform' }}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <img src={heroImage} alt="Luxury Interior" />
                <div className="hero-overlay"></div>
            </motion.div>

            <div className="container hero-content">
                <motion.h2
                    className="serif"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                >
                    Asaba Oasis
                </motion.h2>
                <motion.h1
                    className="serif"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                >
                    Your Taste. Our Pride.
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                >
                    Experience the pinnacle of culinary excellence in the heart of Asaba.
                    A fusion of luxury, ambiance, and authentic flavors.
                </motion.p>
                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
                >
                    <a href="#menu" className="btn-primary">Explore Menu</a>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
