import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';
import { ChevronRight, Sparkles, Wine, UtensilsCrossed } from 'lucide-react';

// Import showcase images
import cocktailShowcase from '../assets/images/menu/oasis_blue.jpg';
import spiritsShowcase from '../assets/images/menu/blue_label.jpg';
import foodShowcase from '../assets/images/menu/meat_pie.jpg';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            title: "Signature Cocktails",
            subtitle: "Crafted to Perfection",
            description: "Experience our handcrafted cocktails, from the vibrant Blue Oasis Lagoon to classic Mojitos.",
            image: cocktailShowcase,
            icon: Wine,
            color: "#2563eb",
            link: "#menu"
        },
        {
            id: 2,
            title: "Premium Spirits",
            subtitle: "World-Class Collection",
            description: "Discover rare whiskeys, cognacs, and champagnes from the finest distilleries worldwide.",
            image: spiritsShowcase,
            icon: Sparkles,
            color: "#1e3a8a",
            link: "#menu"
        },
        {
            id: 3,
            title: "Culinary Excellence",
            subtitle: "Authentic Flavors",
            description: "Savor authentic Nigerian cuisine and international favorites, prepared with passion.",
            image: foodShowcase,
            icon: UtensilsCrossed,
            color: "#c5a059",
            link: "#menu"
        }
    ];

    return (
        <section className="experience-section">
            <div className="container">
                <motion.div
                    className="experience-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Experience Asaba Oasis</h2>
                    <p className="experience-subtitle">Where luxury meets authenticity</p>
                </motion.div>

                <div className="experience-grid">
                    {experiences.map((exp, index) => {
                        const Icon = exp.icon;
                        return (
                            <motion.div
                                key={exp.id}
                                className="experience-card"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                whileHover={{ y: -15 }}
                            >
                                <div className="experience-image-wrapper">
                                    <img src={exp.image} alt={exp.title} className="experience-image" />
                                    <div className="experience-overlay"></div>
                                    <div className="experience-icon-wrapper">
                                        <Icon className="experience-icon" strokeWidth={1.5} />
                                    </div>
                                </div>

                                <div className="experience-content">
                                    <h3 className="experience-title serif">{exp.title}</h3>
                                    <p className="experience-tag">{exp.subtitle}</p>
                                    <p className="experience-description">{exp.description}</p>

                                    <a href={exp.link} className="experience-btn">
                                        <span>Explore</span>
                                        <ChevronRight size={18} />
                                    </a>
                                </div>

                                <div className="experience-shine"></div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Experience;
