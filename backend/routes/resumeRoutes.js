const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

// Resume Schema
const resumeSchema = new mongoose.Schema({
  userId: String,
  name: String,
  email: String,
  phone: String,
  yearsOfExperience: Number,
  skills: [String],
  experience: [
    {
      title: String,
      company: String,
      duration: String,
      description: String,
    },
  ],
  education: [
    {
      degree: String,
      institution: String,
      year: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

const Resume = mongoose.model('Resume', resumeSchema);

// Routes
router.post('/save', async (req, res) => {
  try {
    const resume = new Resume(req.body);
    await resume.save();
    res.json({ message: 'Resume saved', resumeId: resume._id });
  } catch (error) {
    res.status(500).json({ error: 'Error saving resume' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    res.json(resume);
  } catch (error) {
    res.status(404).json({ error: 'Resume not found' });
  }
});

module.exports = router;
