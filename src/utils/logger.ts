import { Request, Response, NextFunction } from "express";

export function canonicalLogLine(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const log = {
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      duration_ms: duration,
    };
    console.log(JSON.stringify(log));
  });

  next();
}
