const Match = require('../models/Match');

// @desc    Get all matches
// @route   GET /api/matches
// @access  Public (or Private depending on requirements)
const getMatches = async (req, res) => {
  try {
    const matches = await Match.find().sort({ date: 1 });
    res.status(200).json(matches);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a match (Admin only)
// @route   POST /api/matches
// @access  Private/Admin
const createMatch = async (req, res) => {
  const { homeTeam, awayTeam, date, groupStage } = req.body;

  try {
    const match = await Match.create({
      homeTeam,
      awayTeam,
      date,
      groupStage,
    });
    res.status(201).json(match);
  } catch (error) {
    res.status(400).json({ message: 'Invalid match data' });
  }
};

// @desc    Update match score & status (Admin only)
// @route   PUT /api/matches/:id
// @access  Private/Admin
const updateMatchScore = async (req, res) => {
  const { status, homeScore, awayScore } = req.body;

  try {
    const match = await Match.findById(req.params.id);

    if (match) {
      match.status = status || match.status;
      if (homeScore !== undefined) match.homeScore = homeScore;
      if (awayScore !== undefined) match.awayScore = awayScore;

      const updatedMatch = await match.save();

      // Trigger recalculation of prediction scores if match is finished...
      // (To be implemented)

      res.status(200).json(updatedMatch);
    } else {
      res.status(404).json({ message: 'Match not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getMatches,
  createMatch,
  updateMatchScore,
};
