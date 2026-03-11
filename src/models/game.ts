import { z } from "zod";

export const GameSchema = z.object({
  id: z.string(),
  player1_move: z.string().nullable().default(null),
  player2_move: z.string().nullable().default(null),
  status: z.string().default("waiting"),
  winner: z.string().nullable().default(null),
  created_at: z.string(),
});

export type Game = z.infer<typeof GameSchema>;
