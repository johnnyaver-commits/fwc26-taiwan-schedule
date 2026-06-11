const SOURCE_URL = "https://worldcup26.ir/get/games";

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=20, stale-while-revalidate=40");

  try {
    const response = await fetch(SOURCE_URL, {
      headers: {
        accept: "application/json",
        "user-agent": "fwc26-taiwan-schedule/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`Score source returned ${response.status}`);
    }

    const payload = await response.json();
    const games = Array.isArray(payload.games) ? payload.games : [];
    const updatedAt = new Date().toISOString();
    const scores = games.map((game) => ({
      id: Number(game.id),
      homeScore: toScore(game.home_score),
      awayScore: toScore(game.away_score),
      finished: String(game.finished).toUpperCase() === "TRUE",
      timeElapsed: normalizeElapsed(game.time_elapsed),
      homeScorers: normalizeScorers(game.home_scorers),
      awayScorers: normalizeScorers(game.away_scorers),
      updatedAt,
    }));

    res.status(200).json({ source: "worldcup26.ir", updatedAt, scores });
  } catch (error) {
    res.status(502).json({
      error: "Unable to load live scores",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

function toScore(value) {
  const score = Number(value);
  return Number.isFinite(score) ? score : null;
}

function normalizeElapsed(value) {
  if (!value || value === "null") return "notstarted";
  return String(value).toLowerCase();
}

function normalizeScorers(value) {
  if (!value || value === "null") return [];
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
