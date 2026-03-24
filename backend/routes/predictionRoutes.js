const express = require('express');
const router = express.Router();
const { getMyPredictions, setPrediction } = require('../controllers/predictionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, setPrediction);

router.route('/me')
  .get(protect, getMyPredictions);

module.exports = router;
