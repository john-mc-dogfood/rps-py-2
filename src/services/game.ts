import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { Game } from "../models/game.js";

const STORAGE_PATH = path.join(process.cwd(), "var", "data", "games.json");

export function loadGames(): Record<string, Game> {
  if (!fs.existsSync(STORAGE_PATH)) {
    return {};
  }
  const data = fs.readFileSync(STORAGE_PATH, "utf-8");
  return JSON.parse(data) as Record<string, Game>;
}

export function saveGames(games: Record<string, Game>): void {
  const dir = path.dirname(STORAGE_PATH);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(STORAGE_PATH, JSON.stringify(games, null, 4), "utf-8");
}

export function createGame(): Game {
  const game: Game = {
    id: crypto.randomBytes(8).toString("hex"),
    player1_move: null,
    player2_move: null,
    status: "waiting",
    winner: null,
    created_at: new Date().toISOString(),
  };

  const games = loadGames();
  games[game.id] = game;
  saveGames(games);

  return game;
}
