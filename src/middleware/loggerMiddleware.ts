import { pinoHttp } from "pino-http";
import type { NextFunction, Request, Response } from "express";
import logger from "../utility/logger.js";

const pinoMiddleware = pinoHttp({
  logger,

  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },
});

// pino-http logs the response when it finishes. Emit a separate entry as soon
// as the request arrives so both sides of the exchange are visible.
const loggerMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  pinoMiddleware(req, res, () => {
    req.log.info("Incoming request");
    next();
  });
};

export default loggerMiddleware;
