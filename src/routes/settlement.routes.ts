import { Router } from "express";
import { settleBooking } from "../services/settlement.service";
import { db } from "../db";

const router = Router();

router.post(
    "/events/booking-completed",
    async (req, res) => {
        try {
            const settlement = await settleBooking(req.body);
            return res.json(settlement);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({
                error: error.message
            });
        }
    }
);
router.get(
    "/settlements/:bookingId",
    (req, res) => {
        db.get(
            `
      SELECT * FROM settlements
      WHERE bookingId = ?
      `,

            [req.params.bookingId],
            (err, row) => {
                if (err) {
                    return res.status(500).json({
                        error: "Database error"
                    });
                }
                if (!row) {
                    return res.status(404).json({
                        error: "Settlement not found"
                    });
                }
                return res.json(row);
            }
        );
    }
);

export default router;