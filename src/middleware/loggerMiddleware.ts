import { pinoHttp } from "pino-http";
import logger from "../utility/logger.js";

const loggerMiddleware = pinoHttp({
  logger,

  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },
});

export default loggerMiddleware;
