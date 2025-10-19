const mongoose = require('mongoose');


const AiInsightSchema = new mongoose.Schema({
fileId: { type: mongoose.Schema.Types.ObjectId, ref: 'File' },
englishSummary: String,
urduSummary: String,
doctorQuestions: [String],
foodSuggestions: [String],
homeRemedies: [String],
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('AiInsight', AiInsightSchema);