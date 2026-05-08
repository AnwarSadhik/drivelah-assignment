import axios from "axios";
import { retry } from "../utils/retry";

interface CapturePaymentPayload {
    preAuthId: string;
    amountInCents: number;
    idempotencyKey: string;
}

export async function capturePayment(
    payload: CapturePaymentPayload
) {
    return retry(async () => {
        const response = await axios.post(
            "http://localhost:4001/capture",
            payload,
            { timeout: 2000 }
        );

        return response.data;
    });
}