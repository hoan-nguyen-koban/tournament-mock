const express = require('express');
const router = express.Router();

// Endpoint 1: Get Current Tournament
router.get('/tournament/current', (req, res) => {
  const { currentTournament } = require('../data/tournaments');

  // Optional: Toggle status via query param for testing
  const status = req.query.status || currentTournament.status;

  if (status === 'none') {
    return res.status(404).json({
      error: {
        code: "NO_TOURNAMENT",
        message: "No active or upcoming tournament",
        status: 404
      }
    });
  }

  res.json({
    ...currentTournament,
    status
  });
});

// Endpoint 2: Get Prizes
router.get('/tournament/:tournamentId/prizes', (req, res) => {
  const { tournamentId } = req.params;
  const prizes = require('../data/prizes');

  if (!prizes[tournamentId]) {
    return res.status(404).json({
      error: {
        code: "TOURNAMENT_NOT_FOUND",
        message: `Tournament with ID '${tournamentId}' does not exist`,
        status: 404
      }
    });
  }

  res.json(prizes[tournamentId]);
});

// Endpoint 3: Get Rules
router.get('/tournament/:tournamentId/rules', (req, res) => {
  const { tournamentId } = req.params;
  const rules = require('../data/rules');

  if (!rules[tournamentId]) {
    return res.status(404).json({
      error: {
        code: "TOURNAMENT_NOT_FOUND",
        message: `Tournament with ID '${tournamentId}' does not exist`,
        status: 404
      }
    });
  }

  res.json(rules[tournamentId]);
});

// Endpoint 4: Get Player Rank and Score
router.get('/tournament/:tournamentId/player/:playerId', (req, res) => {
  const { tournamentId, playerId } = req.params;
  const players = require('../data/players');

  if (!players[tournamentId]) {
    return res.status(404).json({
      error: {
        code: "TOURNAMENT_NOT_FOUND",
        message: `Tournament with ID '${tournamentId}' does not exist`,
        status: 404
      }
    });
  }

  const playerData = players[tournamentId][playerId];

  if (!playerData) {
    return res.status(404).json({
      error: {
        code: "PLAYER_NOT_FOUND",
        message: `Player with ID '${playerId}' not found in tournament`,
        status: 404
      }
    });
  }

  res.json(playerData);
});

// Endpoint 5: Get Leaderboard
router.get('/tournament/:tournamentId/leaderboard', (req, res) => {
  const { tournamentId } = req.params;
  const limit = parseInt(req.query.limit) || 100;
  const { generateLeaderboard } = require('../data/leaderboard');

  if (tournamentId !== 'summer-2026') {
    return res.status(404).json({
      error: {
        code: "TOURNAMENT_NOT_FOUND",
        message: `Tournament with ID '${tournamentId}' does not exist`,
        status: 404
      }
    });
  }

  const fullLeaderboard = generateLeaderboard(tournamentId);
  const limitedLeaderboard = fullLeaderboard.slice(0, Math.min(limit, 100));

  res.json(limitedLeaderboard);
});

module.exports = router;
