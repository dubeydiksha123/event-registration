const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Event = require('../models/Event');

// 1. ईवेंट के लिए रजिस्टर करें (POST)
router.post('/register', async (req, res) => {
    try {
        const { name, email, eventId } = req.body;

        // चेक करें कि क्या ईवेंट मौजूद है
        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found!' });

        // चेक करें कि स्लॉट्स खाली हैं या नहीं
        if (event.availableSlots <= 0) {
            return res.status(400).json({ message: 'No slots available for this event!' });
        }

        // रजिस्ट्रेशन सेव करें
        const registration = new Registration({ name, email, event: eventId });
        await registration.save();

        // ईवेंट के स्लॉट्स 1 कम करें
        event.availableSlots -= 1;
        await event.save();

        res.status(201).json({ message: 'Registered successfully!', registration });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;