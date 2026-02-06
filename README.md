# Tournament Widget - Mock Backend API

Local mock API server for Tournament Widget development and testing.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start server:
   ```bash
   npm run dev
   ```

3. API Base URL: `http://localhost:3001/v1`

## Available Endpoints

### 1. Get Current Tournament
```
GET /v1/tournament/current
```

**Response:**
```json
{
  "tournamentId": "summer-2026",
  "name": "Summer Championship 2026",
  "status": "active",
  "startTime": "2026-06-01T00:00:00Z",
  "endTime": "2026-08-31T23:59:59Z"
}
```

### 2. Get Prizes
```
GET /v1/tournament/{tournamentId}/prizes
```

**Example:** `GET /v1/tournament/summer-2026/prizes`

**Response:**
```json
[
  {
    "tier": "gold",
    "rankRange": "1",
    "amount": 1000,
    "currency": "$"
  },
  {
    "tier": "silver",
    "rankRange": "2-3",
    "amount": 500,
    "currency": "$"
  }
]
```

### 3. Get Rules
```
GET /v1/tournament/{tournamentId}/rules
```

**Example:** `GET /v1/tournament/summer-2026/rules`

**Response:**
```json
{
  "sections": [
    {
      "title": "Eligibility",
      "content": "All registered players are eligible..."
    }
  ]
}
```

### 4. Get Player Rank and Score
```
GET /v1/tournament/{tournamentId}/player/{playerId}
```

**Example:** `GET /v1/tournament/summer-2026/player/player_123`

**Response:**
```json
{
  "playerName": "SpinMaster",
  "rank": 15,
  "score": 7350
}
```

### 5. Get Leaderboard (Top 100)
```
GET /v1/tournament/{tournamentId}/leaderboard?limit=100
```

**Example:** `GET /v1/tournament/summer-2026/leaderboard?limit=10`

**Response:**
```json
[
  {
    "rank": 1,
    "playerName": "DragonSlayer",
    "score": 9500
  },
  {
    "rank": 2,
    "playerName": "LuckySpinner",
    "score": 8800
  }
]
```

## Testing Features

### Toggle Tournament Status
Test different tournament states by passing a query parameter:

```bash
# Active tournament
curl http://localhost:3001/v1/tournament/current?status=active

# Upcoming tournament
curl http://localhost:3001/v1/tournament/current?status=upcoming

# Ended tournament
curl http://localhost:3001/v1/tournament/current?status=ended

# No tournament (returns 404)
curl http://localhost:3001/v1/tournament/current?status=none
```

### Enable Random Error Injection
Simulate server errors for testing error handling:

```bash
ERROR_RATE=0.1 npm run dev  # 10% of requests return 500 error
ERROR_RATE=0.2 npm run dev  # 20% error rate
```

### Health Check
```bash
curl http://localhost:3001/health
```

## Test Data

- **Tournament ID:** `summer-2026`
- **Test Player IDs:**
  - `player_123` - SpinMaster (Rank 15)
  - `player_456` - DragonSlayer (Rank 1)
  - `player_789` - LuckySpinner (Rank 2)
- **Leaderboard Size:** 100 players
- **Update Frequency:** Scores change every 15 seconds

## Live Features

### Dynamic Leaderboard
The leaderboard automatically updates every 15 seconds:
- 5-10 random players have score changes
- Rankings are recalculated
- Simulates real tournament activity

Watch the console for update logs:
```
[2026-02-04T12:00:00.000Z] Leaderboard updated - 7 players changed
```

### Network Delay Simulation
All requests have a random delay of 50-300ms to simulate real network conditions.

## Integration with Widget

Update your widget's API base URL:

```javascript
// In widget development environment
const API_BASE_URL = 'http://localhost:3001/v1';
```

## Testing Examples

### Using cURL

```bash
# Get current tournament
curl http://localhost:3001/v1/tournament/current

# Get prizes
curl http://localhost:3001/v1/tournament/summer-2026/prizes

# Get player rank
curl http://localhost:3001/v1/tournament/summer-2026/player/player_123

# Get leaderboard (top 10)
curl http://localhost:3001/v1/tournament/summer-2026/leaderboard?limit=10

# Test error case
curl http://localhost:3001/v1/tournament/invalid-id/prizes
```

### Using Browser
Open these URLs in your browser:
- http://localhost:3001/health
- http://localhost:3001/v1/tournament/current
- http://localhost:3001/v1/tournament/summer-2026/leaderboard?limit=10

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "status": 404
  }
}
```

**Common error codes:**
- `NO_TOURNAMENT` - No active tournament (404)
- `TOURNAMENT_NOT_FOUND` - Invalid tournament ID (404)
- `PLAYER_NOT_FOUND` - Invalid player ID (404)
- `NOT_FOUND` - Endpoint not found (404)
- `INTERNAL_SERVER_ERROR` - Server error (500)

## Development Notes

### File Structure
```
mock-backend/
├── server.js          # Main Express server
├── data/              # Mock data
│   ├── tournaments.js # Tournament info
│   ├── prizes.js      # Prize structures
│   ├── rules.js       # Tournament rules
│   ├── players.js     # Player data
│   └── leaderboard.js # Dynamic leaderboard
├── routes/
│   └── api.js         # API route handlers
└── package.json
```

### Adding More Test Players

Edit `data/players.js`:
```javascript
module.exports = {
  "summer-2026": {
    "player_999": {
      playerName: "YourTestPlayer",
      rank: 50,
      score: 5000
    }
  }
};
```

### Changing Tournament Status

Edit `data/tournaments.js`:
```javascript
status: "upcoming" // or "active", "ended", "none"
```

## Troubleshooting

**Port already in use:**
```bash
# Change port
PORT=3002 npm run dev
```

**CORS issues:**
- CORS is enabled for all origins in development
- Check browser console for errors

**Leaderboard not updating:**
- Check console logs for update messages
- Updates happen every 15 seconds
- First call generates initial data

## Production Note

⚠️ **This is a development mock server only.** Do not use in production.
- No authentication
- No data persistence
- CORS open to all origins
- In-memory data only

---

**Ready to test:** Start the server with `npm run dev` and point your widget to `http://localhost:3001/v1`
