import React, { useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import './Home.css';
import image1 from '../../assets/img1.jpeg';

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.36 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } }
};

const blogData = [
  {
    title: 'Exploring the Endless Skies: Top Aerial Destinations',
    excerpt: 'Dive into the most breathtaking sky-high spots around the globe, from mountain peaks to coastal flights.',
    image: image1,
    link: '#'
  },
  {
    title: 'Mastering the Art of Sky Booking',
    excerpt: 'Tips and tricks to secure the best deals on your next adventure with GoSky\'s intuitive tools.',
    image: image1,
    link: '#'
  },
  {
    title: 'Behind the Scenes: Our Support Team\'s Journey',
    excerpt: 'Meet the experts who ensure your travels are safe and spectacular, every step of the way.',
    image: image1,
    link: '#'
  },
  {
    title: 'Ultimate Guide to Sky Safety',
    excerpt: 'Essential tips for safe and enjoyable aerial experiences from takeoff to touchdown.',
    image: image1,
    link: '#'
  }
];

export default function Home() {
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const slides = Array(6).fill(null); // 6 slides for loop

  useEffect(() => {}, []);

  return (
    <motion.section className="home-page" variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <div 
        className="carousel-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.h1 className="hero-title">Welcome to GoSky</motion.h1>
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
              <img src={image1} alt={`GoSky Slide ${index + 1}`} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Combined Blog & Announcement with single full bg */}
      <div className="bg-wrapper">
        {/* Blogs */}
        <div className="section-content">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Blogs
          </motion.h2>
          <div className="blogs-grid">
            {blogData.map((blog, index) => (
              <motion.article 
                key={blog.title}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
              >
                <img src={blog.image} alt={blog.title} className="blog-image" />
                <div className="blog-content">
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <a href={blog.link} className="blog-link">Read More →</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Announcement */}
        <div className="section-content">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Announcement
          </motion.h2>
          <div className="blogs-grid">  
            {blogData.map((blog, index) => (
              <motion.article 
                key={blog.title}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
              >
                <img src={blog.image} alt={blog.title} className="blog-image" />
                <div className="blog-content">
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <a href={blog.link} className="blog-link">Read More →</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* NFTS */}
        <div className="section-content">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            NFTS
          </motion.h2>
          <div className="blogs-grid">
            {blogData.map((blog, index) => (
              <motion.article 
                key={blog.title}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
              >
                <img src={blog.image} alt={blog.title} className="blog-image" />
                <div className="blog-content">
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <a href={blog.link} className="blog-link">Read More →</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}