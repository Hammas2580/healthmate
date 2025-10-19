const express = require('express');
const auth = require('../middleware/auth');
const Vitals = require('../models/Vitals');


const router = express.Router();


// Add vitals
router.post('/', auth, async (req, res) => {
try {
const { date, bloodPressure, sugarLevel, weight, notes } = req.body;
const vit = new Vitals({ userId: req.user._id, date: date || Date.now(), bloodPressure, sugarLevel, weight, notes });
await vit.save();
res.json({ vit });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Failed to save vitals' });
}
});


// Get vitals for user
router.get('/', auth, async (req, res) => {
try {
const list = await Vitals.find({ userId: req.user._id }).sort({ date: -1 });
res.json({ vitals: list });
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


module.exports = router;