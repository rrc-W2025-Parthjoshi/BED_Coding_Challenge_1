import express from "express";
import {
  getAllPlayers,
  calculateRating,
  getPlayerById,
} from "./services/playerService";

const app = express();

app.get("/api/v1/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

app.get("/api/v1/players", (req, res) => {
  const players = getAllPlayers();
  res.json({ count: players.length, players });
});

app.get("/api/v1/players/:id", (req, res) => {
  const id = Number(req.params.id);
  const player = getPlayerById(id);

  if (!player) return res.status(404).json({ error: "Player not found" });

  res.json(player);
});

app.get("/api/v1/players/:id/rating", (req, res) => {
  const id = Number(req.params.id);
  const player = getPlayerById(id);

  if (!player) return res.status(404).json({ error: "Player not found" });

  const rating = calculateRating(player);
  const gamesPlayed = player.wins + player.losses;

  res.json({
    id: player.id,
    name: player.name,
    rating: rating,
    gamesPlayed: gamesPlayed
  });
});

export default app;