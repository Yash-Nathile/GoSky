// controllers/faqController.js
const Faq = require('../models/Faq');

exports.getAllFaqs = async (req, res) => {
  try {
    const faqs = await Faq.find({}).sort({ createdAt: 1 }); // Sort by creation order; adjust as needed
    res.status(200).json({
      success: true,
      data: faqs,
      count: faqs.length
    });
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch FAQs',
      message: error.message
    });
  }
};

// Optional: POST route to add a new FAQ (for admin/seeding)
exports.createFaq = async (req, res) => {
  try {
    const { question, answer, image } = req.body;
    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        error: 'Question and answer are required'
      });
    }

    const newFaq = new Faq({
      question,
      answer,
      image: image || null
    });

    const savedFaq = await newFaq.save();
    res.status(201).json({
      success: true,
      data: savedFaq
    });
  } catch (error) {
    console.error('Error creating FAQ:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create FAQ',
      message: error.message
    });
  }
};