const Prediction = require('../models/Prediction');
const Match = require('../models/Match');

// @desc    Get user predictions
// @route   GET /api/predictions/me
// @access  Private
const getMyPredictions = async (req, res) => {
  try {
    const predictions = await Prediction.find({ user: req.user._id }).populate('match');
    res.status(200).json(predictions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create or Update a prediction
// @route   POST /api/predictions
// @access  Private
const setPrediction = async (req, res) => {
  const { matchId, predictedHomeScore, predictedAwayScore } = req.body;

  try {
    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    if (match.status !== 'pending') {
      return res.status(400).json({ message: 'Match has already started or finished' });
    }

    // Check if prediction already exists
    let prediction = await Prediction.findOne({ user: req.user._id, match: matchId });

    if (prediction) {
      prediction.predictedHomeScore = predictedHomeScore;
      prediction.predictedAwayScore = predictedAwayScore;
      await prediction.save();
    } else {
      prediction = await Prediction.create({
        user: req.user._id,
        match: matchId,
        predictedHomeScore,
        predictedAwayScore
      });
    }

    res.status(200).json(prediction);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getMyPredictions,
  setPrediction,
};
