const express = require('express');
const router = express.Router();
const careerController = require('../Controllers/CareerController');

// Make sure the file '../controllers/CareerController.js' exists and exports getCareers, addCareer, updateCareer, and deleteCareer functions.

router.get('/', careerController.getCareers);
router.post('/', careerController.addCareer);
router.put('/:id', careerController.updateCareer);
router.delete('/:id', careerController.deleteCareer);

module.exports = router;
