import { IncomingMessage, ServerResponse } from "node:http";
import type { Interceptor } from "../handler.ts";

export type ExpressMiddleware = (
  req: IncomingMessage,
  res: ServerResponse,
  next: (err?: unknown) => void,
) => void;

export const adaptExpressMiddleware: (
  middleware: ExpressMiddleware,
) => Interceptor = (middleware) => (next) => async (req, res) => {
  middleware(req, res, () => {});
  await next(req, res);
};
