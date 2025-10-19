const mongoose = require('mongoose');


const VitalsSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
date: { type: Date, default: Date.now },
bloodPressure: String,
sugarLevel: String,
weight: Number,
notes: String
});


module.exports = mongoose.model('Vitals', VitalsSchema);