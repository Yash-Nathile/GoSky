const Announcement = require('../models/Announcement');

// Get all announcements
const getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find({}).sort({ createdAt: -1 }); 
    res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Optional: Create a new announcement (for admin use)
const createAnnouncement = async (req, res) => {
  try {
    const { title, date, image, link } = req.body;
    const newAnnouncement = new Announcement({
      title,
      date,
      image,
      link
    });
    await newAnnouncement.save();
    res.status(201).json({
      success: true,
      data: newAnnouncement
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid data',
      error: error.message
    });
  }
};

module.exports = {
  getAllAnnouncements,
  createAnnouncement
};