// seedFaqs.js
const mongoose = require('mongoose');
const Faq = require('./../models/Faq'); 
require('dotenv').config();

const seedData = [
  {
    question: 'What is Age of Swords?',
    answer: 'Age of Swords is an epic blockchain-based NFT game where players forge their destiny as warriors in a fantasy realm, battling foes, collecting rare artifacts, and claiming territories through strategic gameplay and Web3 integrations.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'How do I participate in the Airdrop?',
    answer: 'Join the Airdrop by connecting your wallet on the Airdrop page, completing daily quests like social shares and referrals, and accumulating points to claim AOSX tokens and exclusive NFTs. The campaign runs for one month with escalating rewards.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'What is the Presale and how to buy?',
    answer: 'The Presale offers early access to premium NFTs at discounted rates. Visit the Presale page, connect your wallet, and purchase using ETH. Tiers include Warrior, Champion, and Legend packs with increasing rarity and bonuses.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'How does the NFT Collection work?',
    answer: 'Our NFT Collection features unique digital assets like weapons, armor, and mounts. Mint, trade, or stake them in-game for boosts. Each NFT has rarity levels from Common to Legendary, with utilities in battles and governance.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'What blockchain does the game use?',
    answer: 'Age of Swords is built on Ethereum, ensuring secure, decentralized transactions for NFTs and tokenomics. Future expansions may include layer-2 solutions for faster, cheaper gameplay.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'How can I contact support?',
    answer: 'Reach our support team via the Contact Us page, Discord community, or email at support@ageofswords.com. We respond within 24 hours for all inquiries about gameplay, wallets, or events.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'What are AOSX Tokens used for?',
    answer: 'AOSX is the utility token for in-game purchases, staking rewards, governance voting, and marketplace fees. Earn it through quests, battles, and airdrops to enhance your warrior\'s power.',
    image: '/assets/img1.jpeg'
  },
  {
    question: 'Is the game free to play?',
    answer: 'Yes, Age of Swords features a free-to-play model with optional NFT purchases for advanced features. Start as a novice warrior and progress through skill and strategy, or invest in NFTs for a head start.',
    image: '/assets/img1.jpeg'
  }
];
const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME || 'GoSky';

if (!MONGO_URI) {
  console.error('MONGO_URI not set in .env – Cannot seed.');
  process.exit(1);
}

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  dbName: DB_NAME
})
.then(async () => {
  console.log('Connected to MongoDB for seeding');
  try {
    await Faq.deleteMany({}); // Clear existing FAQs (optional – comment out to append)
    const inserted = await Faq.insertMany(seedData);
    console.log(`FAQs seeded successfully: ${inserted.length} items inserted.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
})
.catch(err => {
  console.error('MongoDB connection error during seeding:', err);
  process.exit(1);
});