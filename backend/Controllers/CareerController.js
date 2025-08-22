const Career = require('../Model/CareerModel');

// Get all careers
exports.getCareers = async (req, res) => {
  try {
    const { search = '', industry = '' } = req.query;

    const filter = {};
    if (search) filter.title = { $regex: search, $options: 'i' };
    if (industry && industry !== 'All') filter.industry = industry;

    const careers = await Career.find(filter).sort({ createdAt: -1 });
    res.json({ careers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add new career
exports.addCareer = async (req, res) => {
  try {
    const career = new Career(req.body);
    await career.save();
    res.status(201).json({ message: 'Career added successfully', career });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update career
exports.updateCareer = async (req, res) => {
  try {
    const career = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!career) return res.status(404).json({ message: 'Career not found' });
    res.json({ message: 'Career updated successfully', career });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete career
exports.deleteCareer = async (req, res) => {
  try {
    const career = await Career.findByIdAndDelete(req.params.id);
    if (!career) return res.status(404).json({ message: 'Career not found' });
    res.json({ message: 'Career deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
