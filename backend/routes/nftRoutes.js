// routes/nftRoutes.js
const express = require('express');
const router = express.Router();
const nftController = require('../controllers/nftController');

// GET /api/nfts - Fetch all NFTs
router.get('/', nftController.getAllNfts);

// POST /api/nfts - Create a new NFT (optional, for seeding/admin)
router.post('/', nftController.createNft);

module.exports = router;