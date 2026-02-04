import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'Chinyere Okafor',
            location: 'Asaba, Delta State',
            rating: 5,
            text: 'Absolutely phenomenal! The ambiance is world-class and the food is exceptional. Every dish tells a story. This is easily the best dining experience in Asaba.',
            avatar: 'CO'
        },
        {
            id: 2,
            name: 'Emeka Nnamdi',
            location: 'Lagos',
            rating: 5,
            text: 'I traveled from Lagos specifically for this restaurant and it exceeded all expectations. The attention to detail is remarkable. A true oasis of culinary excellence!',
            avatar: 'EN'
        },
        {
            id: 3,
            name: 'Adaeze Okoli',
            location: 'Abuja',
            rating: 5,
            text: 'From the moment you walk in, you know you\'re in for something special. The service is impeccable and the menu is a perfect blend of tradition and innovation.',
            avatar: 'AO'
        },
        {
            id: 4,
            name: 'Oluwaseun Balogun',
            location: 'Asaba, Delta State',
            rating: 5,
            text: 'This place has become my go-to for special occasions. The atmosphere is elegant, the staff is professional, and every meal is a celebration. Highly recommended!',
            avatar: 'OB'
        },
        {
            id: 5,
            name: 'Ngozi Eze',
            location: 'Port Harcourt',
            rating: 5,
            text: 'Asaba Oasis sets the standard for fine dining. The presentation is artful, flavors are exquisite, and the whole experience feels luxurious. Worth every naira!',
            avatar: 'NE'
        },
        {
            id: 6,
            name: 'Tunde Adeyemi',
            location: 'Benin City',
            rating: 5,
            text: 'An absolute gem! The cocktails are perfectly crafted, the food is divine, and the ambiance is perfect for both business and pleasure. Five stars all the way!',
            avatar: 'TA'
        }
    ];

    const renderStars = (rating) => {
        return [...Array(5)].map((_, index) => (
            <Star
                key={index}
                size={16}
                fill={index < rating ? '#1e3a8a' : 'none'}
                stroke={index < rating ? '#1e3a8a' : '#cbd5e1'}
                strokeWidth={2}
            />
        ));
    };

    return (
        <section id="testimonials" className="testimonials-section section-padding">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">What Our Guests Say</h2>
                    <p className="section-subtitle serif">
                        Discover why diners from across Nigeria choose Asaba Oasis
                    </p>
                </motion.div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            className="testimonial-card glass"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                        >
                            <div className="quote-icon">
                                <Quote size={32} />
                            </div>

                            <div className="stars">
                                {renderStars(testimonial.rating)}
                            </div>

                            <p className="testimonial-text">"{testimonial.text}"</p>

                            <div className="testimonial-author">
                                <div className="avatar">
                                    {testimonial.avatar}
                                </div>
                                <div className="author-info">
                                    <h4 className="author-name">{testimonial.name}</h4>
                                    <p className="author-location">{testimonial.location}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
