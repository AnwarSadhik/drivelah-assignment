import express from "express";
import { logger } from "./utils/logger";

const app = express();

app.use(express.json());

app.post("/capture", async (req, res) => {
  logger.info("[MOCK PAYMENT] Capture request received");
  // const shouldFail = true;
  const shouldFail = Math.random() < 0.15; // 15% failure rate

  // simulate timeout
  if (shouldFail && Math.random() < 0.5) {
    logger.info(
      "[MOCK PAYMENT] Simulating timeout"
    );

    return setTimeout(() => {
      res.status(504).json({
        error: "Gateway timeout"
      });
    }, 3000);
  }

  // 500 error
  if (shouldFail) {
    logger.info(
      "[MOCK PAYMENT] Simulating 500 error"
    );

    return res.status(500).json({
      error: "Payment gateway failure"
    });
  }

  logger.info(
    "[MOCK PAYMENT] Payment success"
  );

  return res.json({
    success: true,
    paymentRef:
      "pay_" + Math.random().toString(36).slice(2)
  });
});
app.listen(4001, () => {
  logger.info("Mock payment gateway running on 4001");
});