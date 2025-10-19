const express = require('express');
const File = require('../models/File');
const AiInsight = require('../models/AiInsight');
const { analyzeReport } = require('../utils/gemini');


const router = express.Router();


// Trigger AI analysis for a file (fileId in body)
router.post('/analyze', auth, async (req, res) => {
try {
const { fileId } = req.body;
const file = await File.findById(fileId);
if (!file) return res.status(404).json({ message: 'File not found' });
if (file.userId.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });


const aiResult = await analyzeReport(file.fileUrl, { userId: req.user._id });


const insight = new AiInsight({
fileId: file._id,
englishSummary: aiResult.englishSummary,
urduSummary: aiResult.urduSummary,
doctorQuestions: aiResult.doctorQuestions,
foodSuggestions: aiResult.foodSuggestions,
homeRemedies: aiResult.homeRemedies
});
await insight.save();


file.aiInsightId = insight._id;
await file.save();


res.json({ insight });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'AI analysis failed' });
}
});


// Get insight by fileId
router.get('/insight/:fileId', auth, async (req, res) => {
try {
const insight = await AiInsight.findOne({ fileId: req.params.fileId });
if (!insight) return res.status(404).json({ message: 'Insight not found' });
res.json({ insight });
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


module.exports = router;