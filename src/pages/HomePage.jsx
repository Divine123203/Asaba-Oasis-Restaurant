import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Menu from '../components/Menu';
import Testimonials from '../components/Testimonials';
import Location from '../components/Location';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div className="homepage">
            <Navbar />
            <Hero />
            <About />
            <Experience />
            <Menu />
            <Testimonials />
            <Location />
            <Footer />
        </div>
    );
};

export default HomePage;
