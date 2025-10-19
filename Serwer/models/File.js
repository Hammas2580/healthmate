const mongoose = require('mongoose');


const FileSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
fileUrl: { type: String, required: true },
fileType: { type: String },
uploadDate: { type: Date, default: Date.now },
aiInsightId: { type: mongoose.Schema.Types.ObjectId, ref: 'AiInsight' }
});


module.exports = mongoose.model('File', FileSchema);