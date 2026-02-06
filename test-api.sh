#!/bin/bash
# Quick test script for mock API

BASE_URL="http://localhost:3001/v1"

echo "=========================================="
echo "Testing Tournament Widget Mock API"
echo "=========================================="
echo ""

echo "1. Health Check"
curl -s http://localhost:3001/health | python -m json.tool
echo ""
echo ""

echo "2. Get Current Tournament"
curl -s $BASE_URL/tournament/current | python -m json.tool
echo ""
echo ""

echo "3. Get Prizes"
curl -s $BASE_URL/tournament/summer-2026/prizes | python -m json.tool
echo ""
echo ""

echo "4. Get Player Rank"
curl -s $BASE_URL/tournament/summer-2026/player/player_123 | python -m json.tool
echo ""
echo ""

echo "5. Get Leaderboard (Top 5)"
curl -s "$BASE_URL/tournament/summer-2026/leaderboard?limit=5" | python -m json.tool
echo ""
echo ""

echo "6. Test Error Case (Invalid Tournament)"
curl -s $BASE_URL/tournament/invalid-id/prizes | python -m json.tool
echo ""
echo ""

echo "=========================================="
echo "All tests complete!"
echo "=========================================="
