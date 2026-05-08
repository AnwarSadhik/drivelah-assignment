import { v4 as uuidv4 } from 'uuid';
import { db } from '../db';
import { Settlement } from '../types/settlement';
import { BookingCompletedEvent } from '../types/booking';
import { calculateSettlement } from './calculation.service';
import { capturePayment } from './payment.service';
import { logger } from '../utils/logger';


export async function settleBooking(event: BookingCompletedEvent) : Promise<Settlement | undefined> {
    const existingSettlement = await findSettlementByBookingId(event.bookingId);

    if (existingSettlement) {
        console.log(`Settlement already exists for booking ${event.bookingId}`);
        return existingSettlement;
    }
    const amountCents = calculateSettlement(event); // calculate final amount

    // 3. capture payment
    const paymentResult =
        await capturePayment({
            preAuthId: event.preAuthId,
            amountInCents: amountCents,
            idempotencyKey: event.bookingId
        });

    // 4. create settlement record
    const settlement: Settlement = {
        id: uuidv4(),
        bookingId: event.bookingId,
        userId: event.userId,
        amountCents,
        status: "SUCCESS",
        paymentRef: paymentResult.paymentRef,
        createdAt: new Date().toISOString()
    };
    
    // 5. persist
    await insertSettlement(settlement);

    // 6. emit event (mock/log)
    logger.info(`BookingSettled emitted bookingId: ${event.bookingId}, amount: ${amountCents} cents`);
    return settlement;
}

function findSettlementByBookingId(
    bookingId: string
): Promise<any> {

    return new Promise((resolve, reject) => {
        db.get(
            `
      SELECT * FROM settlements
      WHERE bookingId = ?
      `,
            [bookingId],

            (err, row) => {

                if (err) {
                    return reject(err);
                }

                resolve(row);
            }
        );
    });
}

function insertSettlement(
  settlement: any
): Promise<void> {

  return new Promise((resolve, reject) => {

    db.run(
      `
      INSERT INTO settlements (
        id,
        bookingId,
        userId,
        amountCents,
        status,
        paymentRef,
        createdAt
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,

      [
        settlement.id,
        settlement.bookingId,
        settlement.userId,
        settlement.amountCents,
        settlement.status,
        settlement.paymentRef,
        settlement.createdAt
      ],

      (err) => {

        if (err) {
          return reject(err);
        }

        resolve();
      }
    );
  });
}