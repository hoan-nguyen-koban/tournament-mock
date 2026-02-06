const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Enable CORS for all origins (dev only)
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Simulated network delay (50-300ms)
app.use((req, res, next) => {
  const delay = Math.floor(Math.random() * 250) + 50;
  setTimeout(next, delay);
});

// Optional: Random error injection
const ERROR_RATE = parseFloat(process.env.ERROR_RATE) || 0;
if (ERROR_RATE > 0) {
  app.use((req, res, next) => {
    if (Math.random() < ERROR_RATE) {
      return res.status(500).json({
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "Simulated server error for testing",
          status: 500
        }
      });
    }
    next();
  });
}

// API routes
app.use('/v1', apiRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: "Endpoint not found",
      status: 404
    }
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: err.message || "Internal server error",
      status: 500
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 Tournament Widget Mock API Server');
  console.log('='.repeat(60));
  console.log(`Server running at: http://localhost:${PORT}`);
  console.log(`API base URL: http://localhost:${PORT}/v1`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log('');
  console.log('Available endpoints:');
  console.log('  GET /v1/tournament/current');
  console.log('  GET /v1/tournament/{tournamentId}/prizes');
  console.log('  GET /v1/tournament/{tournamentId}/rules');
  console.log('  GET /v1/tournament/{tournamentId}/player/{playerId}');
  console.log('  GET /v1/tournament/{tournamentId}/leaderboard?limit=100');
  console.log('');
  console.log('Test data:');
  console.log('  Tournament ID: summer-2026');
  console.log('  Player IDs: player_123, player_456, player_789');
  console.log('');
  console.log(`Error rate: ${ERROR_RATE * 100}%`);
  console.log('Leaderboard updates every 15 seconds');
  console.log('='.repeat(60));
});
