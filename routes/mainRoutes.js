const express = require('express');
const analyzeController = require('../controllers/analyzeController');

const router = express.Router();

router.get('/', analyzeController.renderHome);
router.get('/dashboard', analyzeController.renderDashboard);
router.get('/history', analyzeController.getHistory);
router.post('/analyze', analyzeController.analyzeImage);

module.exports = router;
