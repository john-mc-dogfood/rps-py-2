import { Router, Request, Response } from "express";
import { createGame, loadGames } from "../services/game.js";

export const gamesRouter = Router();

gamesRouter.get("/games", (_req: Request, res: Response) => {
  const games = loadGames();
  res.status(200).json(games);
});

gamesRouter.post("/games", (_req: Request, res: Response) => {
  const game = createGame();
  res.status(201).json(game);
});
