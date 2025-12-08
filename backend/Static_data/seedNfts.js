const mongoose = require('mongoose');
const Nft = require('./../models/Nft'); 
require('dotenv').config();

const seedData = [
  {
    title: 'Turbo Engine Mk7',
    rarity: 'Legendary',
    price: '0.5 ETH',
    image: '/assets/Turbo_engine_7.jpg',
    description: 'High-performance turbo engine with advanced cooling for maximum output.',
    link: '#',
    attackPower: 95,
    defencePower: 70
  },
  {
    title: 'Vortex Engine X1',
    rarity: 'Epic',
    price: '0.3 ETH',
    image: '/assets/Turbo_engine_1.jpeg',
    description: 'Compact vortex design delivering explosive torque and efficiency.',
    link: '#',
    attackPower: 85,
    defencePower: 90
  },
  {
    title: 'Quantum Drive Core',
    rarity: 'Rare',
    price: '0.2 ETH',
    image: '/assets/Turbo_engine_2.jpeg',
    description: 'Quantum-stabilized core for seamless power transitions.',
    link: '#',
    attackPower: 75,
    defencePower: 80
  },
  {
    title: 'Pulse Jet Booster',
    rarity: 'Uncommon',
    price: '0.1 ETH',
    image: '/assets/Turbo_engine_3.jpeg',
    description: 'Pulse jet technology for rapid acceleration bursts.',
    link: '#',
    attackPower: 90,
    defencePower: 60
  },
  {
    title: 'Nebula Fusion Reactor',
    rarity: 'Legendary',
    price: '0.6 ETH',
    image: '/assets/Turbo_engine_4.jpeg',
    description: 'Fusion reactor harnessing nebula energy for sustained power.',
    link: '#',
    attackPower: 100,
    defencePower: 85
  },
  {
    title: 'Titan Overdrive',
    rarity: 'Epic',
    price: '0.4 ETH',
    image: '/assets/Turbo_engine_5.jpg',
    description: 'Overdrive system built for heavy-duty endurance.',
    link: '#',
    attackPower: 80,
    defencePower: 95
  },
  {
    title: 'Echo Thrust Module',
    rarity: 'Rare',
    price: '0.25 ETH',
    image: '/assets/Turbo_engine_5.jpg',
    description: 'Echo module amplifying thrust through resonance.',
    link: '#',
    attackPower: 70,
    defencePower: 75
  },
  {
    title: 'Storm Surge Igniter',
    rarity: 'Uncommon',
    price: '0.15 ETH',
    image: '/assets/Turbo_engine_6.jpg',
    description: 'Igniter simulating storm surges for volatile power spikes.',
    link: '#',
    attackPower: 88,
    defencePower: 65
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
  console.log('Connected to MongoDB for seeding NFTs');
  try {
    await Nft.deleteMany({}); // Clear existing NFTs (optional – comment out to append)
    const inserted = await Nft.insertMany(seedData);
    console.log(`NFTs seeded successfully: ${inserted.length} items inserted.`);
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