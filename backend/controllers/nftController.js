// controllers/nftController.js
const Nft = require('../models/Nft');

exports.getAllNfts = async (req, res) => {
  try {
    const nfts = await Nft.find({}).sort({ createdAt: 1 }); // Sort by creation order; adjust as needed
    res.status(200).json({
      success: true,
      data: nfts,
      count: nfts.length
    });
  } catch (error) {
    console.error('Error fetching NFTs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch NFTs',
      message: error.message
    });
  }
};

// Optional: POST route to add a new NFT (for admin/seeding)
exports.createNft = async (req, res) => {
  try {
    const { title, rarity, price, image, description, link } = req.body;
    if (!title || !rarity || !price || !description) {
      return res.status(400).json({
        success: false,
        error: 'Title, rarity, price, and description are required'
      });
    }

    const newNft = new Nft({
      title,
      rarity,
      price,
      image: image || null,
      description,
      link: link || '#'
    });

    const savedNft = await newNft.save();
    res.status(201).json({
      success: true,
      data: savedNft
    });
  } catch (error) {
    console.error('Error creating NFT:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create NFT',
      message: error.message
    });
  }
};