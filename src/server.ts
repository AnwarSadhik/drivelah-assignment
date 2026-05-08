import express from "express";
import pinoHttp from "pino-http";
import { logger } from "./utils/logger";
import "./db";
import settlementRoutes from "./routes/settlement.routes";

const app = express();
app.use(express.json());

app.use(
  pinoHttp({
    logger
  })
);
app.use(settlementRoutes);
app.use((req, res) => {
  res.status(404).json({
    status: "Not found",
    message: `Endpoint ${req.method} ${req.path} does not exist`
  });
});

app.listen(4000, () => {
  logger.info("Settlement service running on port 4000");
});