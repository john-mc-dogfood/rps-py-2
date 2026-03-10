import { Router, Request, Response } from "express";
import { createGame } from "../services/game.js";

export const gamesRouter = Router();

gamesRouter.post("/games", (_req: Request, res: Response) => {
  const game = createGame();
  res.status(201).json(game);
});
