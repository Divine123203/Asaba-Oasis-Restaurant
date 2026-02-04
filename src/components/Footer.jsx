import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Footer.css';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import logoImg from '../assets/images/logo.png';

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleNavClick = (href, route = '/') => {
        // If it's the menu page route, navigate directly
        if (route === '/menu') {
            navigate('/menu');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (route === '/' && location.pathname !== '/') {
            // If we're not on homepage, navigate to homepage first
            navigate('/');
            // Then scroll to section after a brief delay
            setTimeout(() => {
                const element = document.querySelector(href);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            // We're already on homepage, just scroll
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <footer className="footer section-padding bg-surface">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src={logoImg} alt="Asaba Oasis Logo" className="footer-logo" />
                        <p className="tagline">Your taste our pride</p>
                        <div className="social-links">
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="serif">Quick Links</h4>
                        <ul>
                            <li>
                                <a
                                    href="#hero"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick('#hero', '/');
                                    }}
                                >
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#about"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick('#about', '/');
                                    }}
                                >
                                    Our Story
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/menu"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick('/menu', '/menu');
                                    }}
                                >
                                    The Menu
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#location"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick('#location', '/');
                                    }}
                                >
                                    Find Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4 className="serif">Join the Oasis</h4>
                        <p>Subscribe for exclusive events and menu updates.</p>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Your Email" />
                            <button type="submit">Join</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Asaba Oasis Restaurant. All Rights Reserved.</p>
                    <p>Designed with Luxury in Mind.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
