import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';
import image1 from '../../assets/img1.jpeg'; // For background and character

export default function Contact() {
  const [selectedCategory, setSelectedCategory] = useState('help-account'); // Default to first category
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    description: '',
    collection: '',
    telegramUsername: '',
  });
  const [selectedFiles, setSelectedFiles] = useState([]);

  const categoryOptions = [
    { value: 'help-account', label: 'I need help with my account' },
    { value: 'general-feedback', label: 'General Feedback' },
    { value: 'report-bug', label: 'Report a Bug' },
    { value: 'collaboration', label: 'Collaboration Request' }
  ];

  const getButtonText = () => {
    switch (selectedCategory) {
      case 'help-account':
        return 'Submit Help Request →';
      case 'general-feedback':
        return 'Submit Feedback →';
      case 'report-bug':
        return 'Report Bug →';
      case 'collaboration':
        return 'Submit Collaboration Request →';
      default:
        return 'Submit →';
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + selectedFiles.length <= 10) {
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  const formDataToSend = new FormData();
  formDataToSend.append('category', selectedCategory);
  formDataToSend.append('name', formData.name);
  formDataToSend.append('email', formData.email);
  if (formData.subject) formDataToSend.append('subject', formData.subject);
  formDataToSend.append('description', formData.description);
  if (formData.collection) formDataToSend.append('collection', formData.collection);
  if (formData.telegramUsername) formDataToSend.append('telegramUsername', formData.telegramUsername);
  selectedFiles.forEach(file => formDataToSend.append('files', file));

  try {
const response = await fetch('http://localhost:4000/api/contacts', { 
  method: 'POST',
  body: formDataToSend,
});
    if (response.ok) {
      alert('Submitted successfully!');
      // Reset form
    } else {
      alert('Error submitting.');
    }
  } catch (error) {
    console.error('Submit error:', error);
  }
};

  const isHelpAccount = selectedCategory === 'help-account';
  const isGeneralFeedback = selectedCategory === 'general-feedback';
  const isReportBug = selectedCategory === 'report-bug';
  const isCollaboration = selectedCategory === 'collaboration';

  const showNameEmail = isHelpAccount || isGeneralFeedback;
  const showEmailNameSubject = isReportBug;
  const showCollectionNameEmailTelegram = isCollaboration;

  return (
    <motion.section className="contact-page" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
      {/* Hero Section */}
      <div className="hero-section">
        <motion.h1 className="hero-title">What can we do for you?</motion.h1>
      </div>

      {/* Category and Form Section */}
      <div className="main-section">
        <div className="section-content">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Let's Have a Chat with Us
          </motion.h2>
          <div className="category-buttons">
            {categoryOptions.map((option) => (
              <motion.button
                key={option.value}
                className={`category-btn ${selectedCategory === option.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(option.value)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {option.label}
              </motion.button>
            ))}
          </div>

          {/* Grid for Form and Support Text */}
          <div className="form-support-grid">
            <motion.div 
              className="form-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <form className="contact-form glassmorphism" onSubmit={handleSubmit}>
                {showNameEmail && (
                  <>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">👤</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">📧</span>
                      </div>
                    </div>
                  </>
                )}
                {showEmailNameSubject && (
                  <>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">📧</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">👤</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="text"
                          name="subject"
                          placeholder="Subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">H</span>
                      </div>
                    </div>
                  </>
                )}
                {showCollectionNameEmailTelegram && (
                  <>
                    <div className="form-group">
                      <input
                        type="text"
                        name="collection"
                        placeholder="Collection"
                        value={formData.collection}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">👤</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">📧</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <div className="input-with-icon">
                        <input
                          type="text"
                          name="telegramUsername"
                          placeholder="Telegram Username"
                          value={formData.telegramUsername}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="icon">📱</span>
                      </div>
                    </div>
                  </>
                )}
                <div className="form-group">
                  <div className="input-with-icon">
                    <textarea
                      name="description"
                      placeholder="Description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={5}
                      required
                    ></textarea>
                    <span className="icon">✏️</span>
                  </div>
                </div>
                <div className="form-group">
                  <label className="file-label">Attachments (Optional)</label>
                  <p className="file-info">Supported formats: JPG, PNG, PDF, DOC, DOCX (up to 10 files)</p>
                  <div className="file-input-wrapper">
                    <input
                      type="file"
                      multiple
                      accept=".jpg,.png,.pdf,.doc,.docx"
                      onChange={handleFileChange}
                      id="file-upload"
                      className="hidden-file-input"
                    />
                    <label htmlFor="file-upload" className="choose-files-btn">
                      Choose Files
                    </label>
                    <span className="file-status">{selectedFiles.length > 0 ? `${selectedFiles.length} file(s) chosen` : 'No file chosen'}</span>
                  </div>
                </div>
                <motion.button 
                  type="submit"
                  className="submit-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {getButtonText()}
                </motion.button>
              </form>
            </motion.div>

            <motion.div 
              className="support-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p className="support-info">
                Need help with your Age of Swords account? Whether you're facing login issues, lost progress, problems with in-game purchases, or simply unsure how to manage your settings—our support team is ready to help you get back into the action.
              </p>
              <motion.img 
                src={image1} 
                alt="Support Character" 
                className="support-character"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}