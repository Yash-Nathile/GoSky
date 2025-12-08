import React, { useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import './NFT.css';

export default function NFT() {
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  const [nftData, setNftData] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const slides = Array(6).fill(null);

  useEffect(() => {
    const fetchNfts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('http://localhost:4000/api/nfts');
        if (!response.ok) {
          throw new Error('Failed to fetch NFTs');
        }
        const result = await response.json();
        setNftData(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNfts();
  }, []);

  if (loading) {
    return (
      <motion.section className="nft-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
        <div className="carousel-container">
          <motion.h1 className="hero-title">Loading NFTs...</motion.h1>
        </div>
        <div className="bg-wrapper">
          <div className="section-content">
            <h2 className="section-title">Forge Your Legend</h2>
            <div className="nfts-grid">
              <p>Loading...</p>
            </div>
          </div>
        </div>
      </motion.section>
    );
  }

  if (error) {
    return (
      <motion.section className="nft-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
        <div className="carousel-container">
          <motion.h1 className="hero-title">NFT Collection</motion.h1>
        </div>
        <div className="bg-wrapper">
          <div className="section-content">
            <h2 className="section-title">Forge Your Legend</h2>
            <div className="nfts-grid">
              <p>Error: {error}</p>
            </div>
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section className="nft-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
      <div 
        className="carousel-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.h1 className="hero-title">NFT Collection</motion.h1>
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
              <img src={nftData[0]?.image || '/assets/img1.jpeg'} alt={`NFT Slide ${index + 1}`} />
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
            Engines
          </motion.h2>
          <div className="nfts-grid">
            {nftData.map((nft, index) => (
              <motion.article 
                key={nft._id || nft.title}
                className="nft-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
              >
                <div className="nft-image-container">
                  <img src={nft.image || '/assets/img1.jpeg'} alt={nft.title} className="nft-image" />
                  <div className="nft-rarity-badge">{nft.rarity}</div>
                </div>
                <div className="nft-content">
                  <h3 className="nft-title">{nft.title}</h3>
                  <div className="power-stats">
                    <div className="stat">
                      <span className="stat-label">Attack Power</span>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill attack" 
                          style={{ width: `${nft.attackPower}%` }}
                        ></div>
                      </div>
                      <span className="stat-value">{nft.attackPower}%</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Defence Power</span>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill defence" 
                          style={{ width: `${nft.defencePower}%` }}
                        ></div>
                      </div>
                      <span className="stat-value">{nft.defencePower}%</span>
                    </div>
                  </div>
                  <p className="nft-description">{nft.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}