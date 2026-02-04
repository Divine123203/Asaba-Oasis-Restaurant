import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import dishImage from '../assets/images/dish.png';

const About = () => {
    return (
        <section id="about" className="about section-padding">
            <div className="container about-grid">
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="image-frame">
                        <img src={dishImage} alt="Gourmet Dish" />
                    </div>
                </motion.div>

                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h2 className="section-title">A Tradition of Taste</h2>
                    <h3 className="serif">Redefining Fine Dining in Asaba</h3>
                    <p>
                        At Asaba Oasis Restaurant, we believe that food is more than just sustenance—it's an experience.
                        Located in the heart of Delta State, we blend local Nigerian flavors with international culinary
                        techniques to create dishes that are as visually stunning as they are delicious.
                    </p>
                    <p>
                        From our signature cocktails to our meticulously crafted main courses, every detail is designed
                        to provide you with an unforgettable dining experience in a luxury setting.
                    </p>
                    <div className="about-stats">
                        <div className="stat">
                            <span className="gold serif">07:00AM</span>
                            <span>Opening Time</span>
                        </div>
                        <div className="stat">
                            <span className="gold serif">20+</span>
                            <span>Categories</span>
                        </div>
                        <div className="stat">
                            <span className="gold serif">Corporate</span>
                            <span>Experience</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
