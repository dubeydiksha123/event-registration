const express = require('express');
const router = express.Router();
const Event = require('../models/Event'); // यह आपके models/Event.js से कनेक्ट करेगा

// 1. नया ईवेंट बनाएं (POST)
router.post('/create', async (req, res) => {
    try {
        const { title, description, date, location, availableSlots } = req.body;
        const newEvent = new Event({ title, description, date, location, availableSlots });
        await newEvent.save();
        res.status(201).json({ message: 'Event created successfully!', event: newEvent });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. सभी ईवेंट्स की लिस्ट देखें (GET)
router.get('/all', async (req, res) => {
    try {
        const events = await Event.find();
        res.status(200).json(events);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;