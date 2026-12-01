import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { initDatabase } from "./database/database.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { apiRoutes } from "./routes/index.js";

export const app = express();

app.disable("x-powered-by");
app.set("trust proxy", env.trustProxy);
app.use(cors({ origin: env.frontendOrigins }));
app.use(express.json({ limit: "1mb" }));
app.use("/api", async (request, _response, next) => {
  if (request.path === "/health") {
    next();
    return;
  }
  try {
    await initDatabase();
    next();
  } catch (error) {
    next(error);
  }
});
app.use("/api", apiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
