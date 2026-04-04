const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const analyzeController = require('../controllers/analyzeController');

// Route: POST /api/analyze
router.post('/analyze', upload.single('resume'), analyzeController.analyzeResume);

module.exports = router;