const mongoose = require('mongoose');
const Announcement = require('./../models/Announcement');
require('dotenv').config();

const seedData = [
  {
    title: 'The Aosx Airdrop Is Live – Begin Your First Quest In The Age Of Swords And Claim Your Treasure Of Aosx',
    date: '04 November',
    image: '/assets/img1.jpeg',   
    link: '#'
  },
  {
    title: 'The Age Of Swords Presale Is Live; Rise, Warrior, And Claim Your Destiny!',
    date: '04 November',
    image: '/assets/img1.jpeg',
    link: '#'
  },
  {
    title: 'The Crystal’s Oath; The Price Of Purity',
    date: '31 July',
    image: '/assets/img1.jpeg',
    link: '#'
  },
  {
    title: "Forged in Fire: The Blacksmith's Legacy",
    date: '15 October',
    image: '/assets/img1.jpeg',
    link: '#'
  },
  {
    title: 'Whispers of the Ancient Forest',
    date: '22 September',
    image: '/assets/img1.jpeg',
    link: '#'
  },
  {
    title: "The Dragon's Hoard: Legends Unearthed",
    date: '10 August',
    image: '/assets/img1.jpeg',
    link: '#'
  },
  {
    title: 'Knights of the Eternal Flame',
    date: '05 December',
    image: '/assets/img1.jpeg',
    link: '#'
  },
  {
    title: 'Shadows Over Eldoria: A Tale of Betrayal',
    date: '18 November',
    image: '/assets/img1.jpeg',
    link: '#'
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
    await Announcement.deleteMany({}); // Clear existing announcements (optional – comment out to append)
    const inserted = await Announcement.insertMany(seedData);
    console.log(`Announcements seeded successfully: ${inserted.length} items inserted.`);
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