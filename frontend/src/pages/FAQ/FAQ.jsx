import React, { useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import './FAQ.css';

export default function FAQ() {
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const slides = Array(6).fill(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:4000/api/faqs');
        if (!response.ok) {
          throw new Error('Failed to fetch FAQs');
        }
        const result = await response.json();
        setFaqData(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (loading) {
    return (
      <motion.section className="faq-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
        <div className="carousel-container">
          <motion.h1 className="hero-title">Loading FAQs...</motion.h1>
        </div>
        <div className="bg-wrapper">
          <div className="section-content">
            <h2 className="section-title">Your Queries Answered</h2>
            <div className="faqs-container">
              <p>Loading...</p>
            </div>
          </div>
        </div>
      </motion.section>
    );
  }

  if (error) {
    return (
      <motion.section className="faq-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
        <div className="carousel-container">
          <motion.h1 className="hero-title">Frequently Asked Questions</motion.h1>
        </div>
        <div className="bg-wrapper">
          <div className="section-content">
            <h2 className="section-title">Your Queries Answered</h2>
            <div className="faqs-container">
              <p>Error: {error}</p>
            </div>
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section className="faq-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
      <div 
        className="carousel-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.h1 className="hero-title">Frequently Asked Questions</motion.h1>
        <motion.div
          className="carousel-track"
          style={{ x }}
          animate={isPaused ? false : { 
            x: ["0%", "-50%"]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {slides.map((_, index) => (
            <div className="carousel-slide" key={index}>
              <img src={faqData[0]?.image || '/assets/img1.jpeg'} alt={`FAQ Slide ${index + 1}`} /> {/* Fallback to first FAQ image or static */}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="bg-wrapper">
        <div className="section-content">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Your Queries Answered
          </motion.h2>
          <div className="faqs-container">
            {faqData.map((faq, index) => (
              <motion.article 
                key={faq._id || index} // Use MongoDB _id or fallback to index
                className="faq-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                viewport={{ once: true }}
              >
                <div className="faq-header" onClick={() => toggleFAQ(index)}>
                  <h3 className="faq-question">{faq.question}</h3>
                  <span className={`faq-icon ${openIndex === index ? 'open' : ''}`}>+</span>
                </div>
                <motion.div 
                  className="faq-answer"
                  initial={false}
                  animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{faq.answer}</p>
                  {faq.image && <img src={faq.image} alt="FAQ illustration" style={{ width: '100%', marginTop: '1rem', borderRadius: '8px' }} />}
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}