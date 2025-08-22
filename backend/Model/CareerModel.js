const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  salaryRange: { type: String, required: true },
  educationRequired: { type: String, required: true },
  jobGrowth: { type: String, required: true },
  skillsRequired: { type: String, required: true },
  industry: { type: String, required: true },
  imageUrl: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Career', careerSchema);
