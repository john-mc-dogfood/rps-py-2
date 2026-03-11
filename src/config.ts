import dotenv from "dotenv";

dotenv.config();

export interface Config {
  port: number;
}

export const config: Config = {
  port: parseInt(process.env.PORT || "3000", 10),
};
