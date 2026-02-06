const playerNames = [
  "DragonSlayer", "LuckySpinner", "SpinMaster", "CasinoKing",
  "WinStreak", "JackpotHunter", "BetMaster", "GoldenTouch",
  "SlotChampion", "RoyalFlush", "DiceRoller", "ChipLeader",
  "AcePlayer", "HighRoller", "SpinWizard", "VegasVibes",
  "WildCard", "BigWinner", "LuckyCharm", "SlotStar",
  "BetBoss", "CasinoAce", "JackpotJoe", "WinKing",
  "SpinQueen", "LuckyLeo", "CardShark", "DiceDominator",
  "SlotSavant", "BettingBeast", "CashCowboy", "FortuneHunter",
  "GambleGuru", "HighStakes", "JackpotJill", "LuckyLion",
  "MegaWin", "NeonNights", "OddsOn", "PrizePlayer",
  "QuickSpin", "ReelRuler", "SlotSensei", "TurboTiger",
  "UltraLuck", "VaultVictory", "WinWave", "XtremePlay",
  "YieldMaster", "ZenithWins", "AlphaPlayer", "BetaBoss",
  "ChampionCash", "DeltaDreams", "EpicEarnings", "FortuneFox",
  "GammaGains", "HeroicHits", "IronWill", "JollyJoker",
  "KingKobra", "LegendLoot", "MysticMoney", "NobleNinja",
  "OmegaOne", "PhoenixPrize", "QuantumQueen", "RegalRich",
  "SilverStorm", "TitanTreasure", "UnicornUltra", "VictoryVault",
  "WarlordWins", "XenonXpert", "YellowYield", "ZodiacZen",
  "ApexAce", "BlazeBet", "CometCash", "DiamondDash",
  "EagleEye", "FlameForge", "GoldGrind", "HawkHunter",
  "IcyIncome", "JadeJackpot", "KnightKash", "LionLegacy",
  "MoonMoney", "NovaNest", "OpalOracle", "PeakProfit",
  "QuasarQuest", "RubyRush", "StarStrike", "ThunderThrill",
  "UranusUltra", "VenusVault", "WolfWinnings", "XenonXcel"
];

let cachedLeaderboard = null;
let lastUpdate = Date.now();

function generateLeaderboard(tournamentId) {
  if (cachedLeaderboard && Date.now() - lastUpdate < 20000) {
    return [...cachedLeaderboard]; // Return copy
  }

  // Generate fresh leaderboard
  const leaderboard = playerNames.map((name, index) => ({
    rank: index + 1,
    playerName: name,
    score: 10000 - (index * 50) + Math.floor(Math.random() * 50)
  }));

  cachedLeaderboard = leaderboard;
  lastUpdate = Date.now();
  return [...leaderboard];
}

function updateLeaderboardScores() {
  if (!cachedLeaderboard) return;

  // Randomly update 5-10 player scores
  const playersToUpdate = Math.floor(Math.random() * 6) + 5;

  for (let i = 0; i < playersToUpdate; i++) {
    const randomIndex = Math.floor(Math.random() * cachedLeaderboard.length);
    const scoreChange = Math.floor((Math.random() - 0.5) * 200); // +/- 100 points
    cachedLeaderboard[randomIndex].score += scoreChange;

    // Keep scores positive
    if (cachedLeaderboard[randomIndex].score < 0) {
      cachedLeaderboard[randomIndex].score = Math.abs(cachedLeaderboard[randomIndex].score);
    }
  }

  // Re-sort by score and update ranks
  cachedLeaderboard.sort((a, b) => b.score - a.score);
  cachedLeaderboard.forEach((player, index) => {
    player.rank = index + 1;
  });

  lastUpdate = Date.now();
  console.log(`[${new Date().toISOString()}] Leaderboard updated - ${playersToUpdate} players changed`);
}

// Update scores every 15 seconds
setInterval(updateLeaderboardScores, 15000);

module.exports = { generateLeaderboard };
