const express = require('express');
const router = express.Router();
const { getMatches, createMatch, updateMatchScore } = require('../controllers/matchController');
const { protect } = require('../middleware/authMiddleware');

// Custom admin middleware
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

router.route('/')
  .get(getMatches)
  .post(protect, admin, createMatch);

router.route('/:id')
  .put(protect, admin, updateMatchScore);

module.exports = router;
