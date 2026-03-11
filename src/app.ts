import express from "express";
import { gamesRouter } from "./routes/games.js";
import { canonicalLogLine } from "./utils/logger.js";

const app = express();

app.use(express.json());
app.use(canonicalLogLine);
app.use(gamesRouter);

export { app };
