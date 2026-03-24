const express = require('express');
const router = express.Router();
const { getMyGroups, createGroup, joinGroup } = require('../controllers/groupController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getMyGroups)
  .post(protect, createGroup);

router.post('/join', protect, joinGroup);

module.exports = router;
