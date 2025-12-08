import React, { useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import axios from 'axios';
import './Announcement.css';
import image1 from '../../assets/img1.jpeg';

// Remove the static blogData array

export default function Announcement() { 
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  const slides = Array(6).fill(null);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/announcements');
        setAnnouncements(response.data.data || []);
      } catch (error) {
        console.error('Error fetching announcements:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  if (loading) {
    return <div>Loading announcements...</div>;
  }

  return (
    <motion.section className="blog-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
      <div
        className="carousel-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.h1 className="hero-title">Announcement</motion.h1>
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
              <img src={image1} alt={`Announcement Slide ${index + 1}`} />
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
            Latest Announcement
          </motion.h2>
          <div className="blogs-grid">
            {announcements.map((announcement, index) => (
              <motion.article
                key={announcement._id || announcement.title}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
              >
                <img src={announcement.image || image1} alt={announcement.title} className="blog-image" />
                <div className="blog-content">
                  <h3 className="blog-title">{announcement.title}</h3>
                  <p className="blog-date">{announcement.date}</p>
                  <a href={announcement.link} className="blog-link">Read Full Article →</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}